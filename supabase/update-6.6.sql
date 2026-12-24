-- Everything the website needs from version 6.2 to 6.6, in one file. It replaces update-6.4.sql.
-- Supabase > SQL Editor > paste all of this > Run. You can run it again at any time. update-6.0.sql must have been run before (once is enough).
-- What people wrote and planned stays as it is; only the list of emails that wait to be sent is tidied up.
-- At the end it shows a small table that says whether the emails can go out.

-- ==================== 6.2: questions and special requests ====================
-- Version 6.2: questions and special requests from the form on the website.
create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  token uuid not null default gen_random_uuid(),   -- lets api/request.js read this one message
  user_id uuid references auth.users on delete cascade,  -- empty for a visitor
  kind text not null check (kind in ('question', 'request')),
  name text not null check (length(name) <= 100),
  email text not null default '' check (length(email) <= 200),  -- only visitors; students are answered in their classroom
  track text not null default '' check (length(track) <= 20),
  body text not null check (length(body) between 1 and 3000),
  sender text,                                     -- fingerprint of the connection, for the daily limit; erased after a day
  done boolean not null default false,
  created_at timestamptz not null default now(),
  claimed_at timestamptz, mailed_at timestamptz, tried_at timestamptz,
  mail_tries int not null default 0
);
create index if not exists requests_at on public.requests (created_at desc);
alter table public.requests enable row level security;
revoke all on public.requests from anon, authenticated;
grant select, delete on public.requests to authenticated;
grant update (done) on public.requests to authenticated;
drop policy if exists "requests: teacher reads" on public.requests;
create policy "requests: teacher reads" on public.requests for select to authenticated using (public.is_teacher());
drop policy if exists "requests: teacher marks" on public.requests;
create policy "requests: teacher marks" on public.requests for update to authenticated using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists "requests: teacher deletes" on public.requests;
create policy "requests: teacher deletes" on public.requests for delete to authenticated using (public.is_teacher());

-- The only way to add a message. Limits: 5 a day for each sender, 60 a day from all visitors together.
create or replace function public.send_request(kind text, name text, email text, track text, body text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  who uuid := auth.uid(); p public.profiles; h jsonb := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb;
  k text := send_request.kind; n text := regexp_replace(btrim(coalesce(send_request.name, '')), '\s+', ' ', 'g'); e text := lower(btrim(coalesce(send_request.email, '')));
  t text := coalesce(send_request.track, ''); b text := btrim(coalesce(send_request.body, ''), E' \t\r\n'); ip text; r public.requests;
begin
  if who is not null then select * into p from public.profiles where id = who; end if;
  -- A teacher who tries the form is treated as a visitor.
  if p.id is null or p.is_teacher then who := null; end if;
  if k is null or k not in ('question', 'request') then raise exception 'ask_kind'; end if;
  if length(b) < 5 or length(b) > 3000 then raise exception 'ask_body'; end if;
  if t !~ '^[a-z0-9]{0,20}$' then t := ''; end if;
  if who is not null then
    n := coalesce(nullif(left(btrim(p.full_name), 100), ''), 'A student'); e := ''; t := left(coalesce(p.track, ''), 20);
  else
    if length(n) < 1 or length(n) > 100 then raise exception 'ask_name'; end if;
    if length(e) > 200 or e !~ '^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"().]{2,}$' then raise exception 'ask_email'; end if;
    if (select count(*) from regexp_matches(b, 'https?://|www\.', 'gi')) > 2 then raise exception 'ask_links'; end if;
  end if;
  perform pg_advisory_xact_lock(620062);
  update public.requests set sender = null where sender is not null and created_at < now() - interval '1 day';
  if who is not null then
    if (select count(*) from public.requests q where q.user_id = who and q.created_at > now() - interval '1 day') >= 5 then raise exception 'ask_limit'; end if;
  else
    ip := coalesce(nullif(h->>'cf-connecting-ip', ''), nullif(split_part(coalesce(h->>'x-forwarded-for', ''), ',', 1), ''));
    ip := case when ip is not null then md5('ask ' || ip) end;
    if (select count(*) from public.requests q where q.user_id is null and (q.email = e or q.sender = ip) and q.created_at > now() - interval '1 day') >= 5 then raise exception 'ask_limit'; end if;
    if (select count(*) from public.requests q where q.user_id is null and q.created_at > now() - interval '1 day') >= 60 then raise exception 'ask_full'; end if;
  end if;
  -- The same message sent twice (a double tap, or a slow connection) is kept once.
  select * into r from public.requests q where q.user_id is not distinct from who and q.email = e and q.body = b and q.created_at > now() - interval '10 minutes' limit 1;
  if r.id is null then insert into public.requests (user_id, kind, name, email, track, body, sender) values (who, k, n, e, t, b, ip) returning * into r; end if;
  return jsonb_build_object('id', r.id, 'token', r.token);
end $$;

-- Used by api/request.js. At most 50 of these emails a day, so that chat and board emails still fit in the free 100.
create or replace function public.request_take(req uuid, secret uuid) returns jsonb
language sql security definer set search_path = public as $$
  with x as (update public.requests set claimed_at = now() where id = req and token = secret and mailed_at is null and (claimed_at is null or claimed_at < now() - interval '2 minutes')
    and (select count(*) from public.requests where mailed_at > now() - interval '1 day') < 50 returning *)
  select jsonb_build_object('kind', kind, 'name', name, 'email', email, 'track', track, 'body', body, 'student', user_id) from x;
$$;
create or replace function public.request_mailed(req uuid, secret uuid, ok boolean) returns void
language sql security definer set search_path = public as $$
  update public.requests set mailed_at = case when ok then now() end, claimed_at = case when ok then claimed_at end where id = req and token = secret and mailed_at is null;
$$;
-- A message whose email did not go out (no connection, or email not set up yet) is tried again for a week.
create or replace function public.request_sweep() returns int
language plpgsql security definer set search_path = public as $$
declare r public.requests; site text; n int := 0;
begin
  select value into site from public.site_settings where key = 'site_url';
  for r in select * from public.requests x where x.mailed_at is null and not x.done and x.mail_tries < 30 and x.created_at between now() - interval '7 days' and now() - interval '1 minute'
      and (x.tried_at is null or x.tried_at < now() - least(interval '6 hours', interval '5 minutes' * power(2, x.mail_tries))) order by x.created_at limit 5 for update skip locked loop
    begin
      execute 'select net.http_post(url := $1, body := $2, headers := $3, timeout_milliseconds := 25000)' using site || '/api/request', jsonb_build_object('id', r.id, 'token', r.token), '{"content-type":"application/json"}'::jsonb;
      update public.requests set mail_tries = mail_tries + 1, tried_at = now() where id = r.id; n := n + 1;
    exception when others then raise warning 'request mail: %', sqlerrm; end;
  end loop;
  return n;
end $$;
revoke execute on function public.send_request(text, text, text, text, text), public.request_take(uuid, uuid), public.request_mailed(uuid, uuid, boolean), public.request_sweep() from public, anon, authenticated;
grant execute on function public.send_request(text, text, text, text, text), public.request_take(uuid, uuid), public.request_mailed(uuid, uuid, boolean) to anon, authenticated;
do $$ begin
  perform cron.schedule('request-sweep', '*/5 * * * *', 'select public.request_sweep()');
exception when others then raise notice 'pg_cron is not available: %', sqlerrm; end $$;

-- ==================== 6.3 to 6.6: emails to students ====================
-- Students get an email when a class is scheduled, moved or cancelled, 10 minutes before each class, and when the teacher writes in their classroom chat.
-- Classes and messages from before are not emailed.

-- One email to one student. What happened within about a minute goes out together, so a weekly class gives one email, not one for each date.
create table if not exists public.class_mails (
  id uuid primary key default gen_random_uuid(),
  token uuid not null default gen_random_uuid(),   -- lets api/schedule.js read this one email
  student_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now(),
  tried_at timestamptz, claimed_at timestamptz, mailed_at timestamptz,
  tries int not null default 0,
  note text not null default ''                    -- why it did not go out, or 'skipped' when there was nothing left to say
);
alter table public.class_mails add column if not exists kind text not null default '';  -- 'soon' = the reminder before a class
alter table public.class_mails add column if not exists req bigint;                     -- the last call to the website, see class_mail_health
-- What the student has to hear: one row for each class, and one for each message of the teacher.
create table if not exists public.class_notices (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null,                           -- the class or the message; a class may be deleted by now
  student_id uuid not null references auth.users on delete cascade,
  mail_id uuid references public.class_mails on delete cascade,
  kind text not null,
  title text not null default '',
  was timestamptz,                                 -- the time the student knows, for a moved or cancelled class
  minutes int not null default 60,
  touched_at timestamptz not null default clock_timestamp()
);
alter table public.class_notices drop constraint if exists class_notices_kind_check;
alter table public.class_notices add constraint class_notices_kind_check check (kind in ('new', 'moved', 'off', 'chat', 'soon'));
create index if not exists class_notices_item on public.class_notices (item_id);
create index if not exists class_notices_open on public.class_notices (student_id) where mail_id is null;
create index if not exists class_notices_mail on public.class_notices (mail_id);
create index if not exists class_mails_open on public.class_mails (student_id) where mailed_at is null;
alter table public.class_mails enable row level security;
alter table public.class_notices enable row level security;
revoke all on public.class_mails, public.class_notices from anon, authenticated;

-- Notes every change of a class that is still to come. A problem here never stops the change itself.
create or replace function public.class_notice() returns trigger
language plpgsql security definer set search_path = public as $$
declare o record; p public.class_notices; ends timestamptz;
begin
  if tg_op = 'DELETE' then o := old; else o := new; end if;
  if tg_op = 'UPDATE' then
    if new.due is not distinct from old.due and new.minutes is not distinct from old.minutes then return null; end if;
    if old.due is not null and old.due < now() and new.due < now() then return null; end if;
  end if;
  if o.kind <> 'lesson' or o.due is null then return null; end if;
  ends := o.due + coalesce(o.minutes, 60) * interval '1 minute';
  if ends < now() then return null; end if;
  if not exists (select 1 from auth.users u where u.id = o.student_id) then return null; end if;
  -- A change that is not emailed yet is brought up to date instead of adding a second one.
  select n.* into p from public.class_notices n left join public.class_mails m on m.id = n.mail_id
    where n.item_id = o.id and n.kind <> 'soon' and (n.mail_id is null or (m.mailed_at is null and (m.claimed_at is null or m.claimed_at < now() - interval '2 minutes'))) order by n.touched_at desc limit 1 for update of n;
  if tg_op = 'DELETE' then
    if p.kind = 'new' then delete from public.class_notices where id = p.id;
    elsif p.id is not null then update public.class_notices set kind = 'off', title = o.title, touched_at = clock_timestamp() where id = p.id;
    else insert into public.class_notices (item_id, student_id, kind, title, was, minutes) values (o.id, o.student_id, 'off', o.title, o.due, coalesce(o.minutes, 60)); end if;
  elsif p.id is not null then update public.class_notices set title = o.title, minutes = coalesce(o.minutes, 60), touched_at = clock_timestamp() where id = p.id;
  elsif tg_op = 'INSERT' then insert into public.class_notices (item_id, student_id, kind, title, minutes) values (o.id, o.student_id, 'new', o.title, coalesce(o.minutes, 60));
  else insert into public.class_notices (item_id, student_id, kind, title, was, minutes) values (o.id, o.student_id, case when old.due is null then 'new' else 'moved' end, o.title, old.due, coalesce(o.minutes, 60)); end if;
  return null;
exception when others then raise warning 'class notice: %', sqlerrm; return null;
end $$;
drop trigger if exists class_notice on public.class_items;
create trigger class_notice after insert or update of due, minutes or delete on public.class_items for each row execute function public.class_notice();

-- Notes every message that the teacher writes to a student.
create or replace function public.chat_notice() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.from_teacher then insert into public.class_notices (item_id, student_id, kind) values (new.id, new.student_id, 'chat'); end if;
  return null;
exception when others then raise warning 'chat notice: %', sqlerrm; return null;
end $$;
drop trigger if exists chat_notice on public.class_messages;
create trigger chat_notice after insert on public.class_messages for each row execute function public.chat_notice();

-- Puts what each student has to hear into one email. "quick" = right after the teacher saved a class or wrote a message.
-- A message waits when the student is on the website right now (and reads it there), or got an email about messages in the last minute.
create or replace function public.class_mail_pack(quick boolean) returns void
language plpgsql security definer set search_path = public as $$
declare s record; m uuid;
begin
  -- A message that the student has read on the website needs no email.
  delete from public.class_notices n using public.class_messages c where n.mail_id is null and n.kind = 'chat' and c.id = n.item_id and c.seen_at is not null;
  for s in select student_id from public.class_notices where mail_id is null group by student_id
      having bool_or(kind <> 'chat') and (quick or max(touched_at) < clock_timestamp() - interval '45 seconds' or min(touched_at) < clock_timestamp() - interval '5 minutes')
        or (not exists (select 1 from public.class_mails m join public.class_notices c on c.mail_id = m.id where m.student_id = class_notices.student_id and c.kind = 'chat' and m.mailed_at > now() - interval '1 minute' and m.note <> 'skipped')
          and (min(touched_at) < clock_timestamp() - interval '45 seconds' or quick and not exists (select 1 from public.class_messages c where c.student_id = class_notices.student_id
            and (case when c.from_teacher then c.seen_at else c.created_at end) > now() - interval '2 minutes'))) loop
    select id into m from public.class_mails where student_id = s.student_id and kind = '' and mailed_at is null and (claimed_at is null or claimed_at < now() - interval '2 minutes') and created_at > now() - interval '7 days' order by created_at limit 1;
    if m is null then insert into public.class_mails (student_id) values (s.student_id) returning id into m;
    else update public.class_mails set tries = least(tries, 3) where id = m; end if;
    update public.class_notices set mail_id = m where student_id = s.student_id and mail_id is null;
  end loop;
end $$;

-- Runs every minute: prepares the emails and the reminders, and asks the website to send them. Failed emails are tried again for a week.
create or replace function public.class_mail_sweep() returns int
language plpgsql security definer set search_path = public as $$
declare i record; r public.class_mails; m uuid; site text; q bigint; n int := 0;
begin
  if auth.uid() is not null and not public.is_teacher() then return 0; end if;
  if not pg_try_advisory_xact_lock(620063) then return 0; end if;
  if auth.uid() is null then insert into public.site_settings values ('mail_clock', now()::text) on conflict (key) do update set value = excluded.value; end if;
  perform public.class_mail_pack(false);
  -- The reminder, 10 minutes before a class. Once for each class and time. Not needed when the class was planned or moved in these last 10 minutes.
  for i in select c.* from public.class_items c where c.kind = 'lesson' and c.due > now() and c.due <= now() + interval '10 minutes 5 seconds' and exists (select 1 from auth.users u where u.id = c.student_id)
      and not exists (select 1 from public.class_notices x where x.item_id = c.id and ((x.kind = 'soon' and x.was = c.due) or (x.kind in ('new', 'moved') and x.touched_at > c.due - interval '10 minutes'))) loop
    insert into public.class_mails (student_id, kind) values (i.student_id, 'soon') returning id into m;
    insert into public.class_notices (item_id, student_id, mail_id, kind, title, was, minutes) values (i.id, i.student_id, m, 'soon', i.title, i.due, coalesce(i.minutes, 60));
  end loop;
  select value into site from public.site_settings where key = 'site_url';
  for r in select * from public.class_mails x where x.mailed_at is null and x.tries < 40 and x.created_at > now() - case when x.kind = 'soon' then interval '10 minutes' else interval '7 days' end
      and (x.tried_at is null or x.tried_at < now() - case when x.kind = 'soon' then interval '50 seconds' else least(interval '3 hours', interval '2 minutes' * power(2, x.tries)) end)
      order by x.kind = 'soon' desc, x.created_at limit 30 for update skip locked loop
    begin
      execute 'select net.http_post(url := $1, body := $2, headers := $3, timeout_milliseconds := 25000)' into q using site || '/api/schedule', jsonb_build_object('id', r.id, 'token', r.token), '{"content-type":"application/json"}'::jsonb;
      update public.class_mails set tries = tries + 1, tried_at = now(), req = q where id = r.id; n := n + 1;
    exception when others then raise warning 'class mail: %', sqlerrm; end;
  end loop;
  return n;
end $$;

-- When the teacher saves a class or writes to a student: the email goes out at once. The page of the teacher passes these to api/schedule.js.
create or replace function public.class_mail_now() returns table (mail uuid, secret uuid)
language plpgsql security definer set search_path = public as $$
begin
  if not coalesce(public.is_teacher(), false) then return; end if;
  perform pg_advisory_xact_lock(620063);
  perform public.class_mail_pack(true);
  return query update public.class_mails x set tries = x.tries + 1, tried_at = now() where x.id in (select y.id from public.class_mails y where y.kind = '' and y.mailed_at is null and y.created_at > now() - interval '7 days'
    and (y.claimed_at is null or y.claimed_at < now() - interval '2 minutes') order by y.created_at desc limit 10) returning x.id, x.token;
end $$;
-- "Email the student" beside a class that was planned before the emails worked.
create or replace function public.class_mail_again(item uuid) returns void
language sql security definer set search_path = public as $$
  insert into public.class_notices (item_id, student_id, kind, title, minutes) select i.id, i.student_id, 'new', i.title, coalesce(i.minutes, 60) from public.class_items i
    where i.id = item and i.kind = 'lesson' and i.due > now() and public.is_teacher() and not exists (select 1 from public.class_notices n where n.item_id = i.id and n.kind <> 'soon');
$$;

-- Used by api/schedule.js with the secret token of the email. The student's address goes to the server only, never to a browser.
-- At most 60 of these emails a day (messages alone: 40, reminders: up to 80), so that sign-up, chat and board emails still fit in the free 100.
create or replace function public.class_mail_take(mail uuid, secret uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.class_mails; list jsonb; chat jsonb; z text;
begin
  select * into r from public.class_mails where id = mail and token = secret and mailed_at is null and (claimed_at is null or claimed_at < now() - interval '2 minutes') for update;
  if r.id is null then return null; end if;
  -- The time and title come from the calendar as it is now. Classes that are over are left out.
  select jsonb_agg(jsonb_build_object('kind', n.kind, 'title', coalesce(i.title, n.title), 'due', i.due, 'was', n.was, 'minutes', coalesce(i.minutes, n.minutes)) order by coalesce(i.due, n.was)) into list
    from public.class_notices n left join public.class_items i on i.id = n.item_id and i.kind = 'lesson'
    where n.mail_id = r.id and n.kind <> 'chat' and case when n.kind = 'off' then n.was else i.due end + coalesce(i.minutes, n.minutes) * interval '1 minute' > now()
      and (n.kind <> 'soon' or (i.due = n.was and i.due > now()));
  select jsonb_agg(jsonb_build_object('body', c.body, 'file', c.file_name) order by c.created_at) into chat
    from public.class_notices n join public.class_messages c on c.id = n.item_id where n.mail_id = r.id and n.kind = 'chat' and c.seen_at is null;
  if list is null and chat is null then update public.class_mails set mailed_at = now(), note = 'skipped' where id = r.id; return null; end if;
  if (select count(*) from public.class_mails where mailed_at > now() - interval '1 day' and note <> 'skipped') >= (case when r.kind = 'soon' then 80 when list is null then 40 else 60 end) then
    update public.class_mails set note = 'limit' where id = r.id; return null; end if;
  update public.class_mails set claimed_at = now() where id = r.id;
  select time_zone into z from public.profiles where is_teacher and time_zone <> '' order by created_at limit 1;
  return (select jsonb_build_object('email', u.email, 'name', coalesce(p.full_name, ''), 'zone', coalesce(p.time_zone, ''), 'teacher_zone', coalesce(z, ''), 'items', coalesce(list, '[]'), 'chat', coalesce(chat, '[]'))
    from auth.users u left join public.profiles p on p.id = u.id where u.id = r.student_id);
end $$;
create or replace function public.class_mailed(mail uuid, secret uuid, ok boolean, why text default '') returns void
language sql security definer set search_path = public as $$
  update public.class_mails set mailed_at = case when ok then now() end, claimed_at = case when ok then claimed_at end, note = left(coalesce(why, ''), 200) where id = mail and token = secret and mailed_at is null;
  update public.class_messages c set mailed_at = now() from public.class_notices n where ok and n.kind = 'chat' and n.item_id = c.id and c.from_teacher and c.mailed_at is null and n.mail_id = mail
    and exists (select 1 from public.class_mails m where m.id = mail and m.token = secret);
$$;
-- For the calendar of the teacher: was the student told about this class, and reminded of it?
drop function if exists public.class_mail_status();
create function public.class_mail_status() returns table (item uuid, mailed timestamptz, note text, known boolean, reminded timestamptz, soon_note text)
language sql security definer set search_path = public as $$
  select i.id, a.mailed_at, coalesce(a.note, ''), a.id is not null, case when b.note <> 'skipped' then b.mailed_at end, coalesce(b.note, '') from public.class_items i
    left join lateral (select n.id, m.mailed_at, m.note from public.class_notices n left join public.class_mails m on m.id = n.mail_id where n.item_id = i.id and n.kind <> 'soon' order by n.touched_at desc limit 1) a on true
    left join lateral (select m.mailed_at, m.note from public.class_notices n join public.class_mails m on m.id = n.mail_id where n.item_id = i.id and n.kind = 'soon' and n.was = i.due order by n.touched_at desc limit 1) b on true
    where public.is_teacher() and i.kind = 'lesson' and i.due > now() - interval '1 day';
$$;
-- For the teacher: can the emails go out? "ran" = seconds since the clock ran last, "answer" = what the website said when an email did not go out.
create or replace function public.class_mail_health() returns jsonb
language plpgsql security definer set search_path = public as $$
declare clock boolean := false; sender boolean; ran numeric; site text; answer text;
begin
  if auth.uid() is not null and not public.is_teacher() then return null; end if;
  begin execute $q$select exists (select 1 from cron.job where jobname = 'class-mail-sweep' and active)$q$ into clock; exception when others then clock := false; end;
  select exists (select 1 from pg_extension where extname = 'pg_net') into sender;
  select round(extract(epoch from now() - value::timestamptz)) into ran from public.site_settings where key = 'mail_clock';
  select value into site from public.site_settings where key = 'site_url';
  begin execute $q$select case when h.error_msg is not null or h.timed_out then 'no answer: ' || left(coalesce(h.error_msg, 'timeout'), 120) when h.status_code <> 200 then 'answer ' || h.status_code end
    from public.class_mails m join net._http_response h on h.id = m.req where m.mailed_at is null and m.note = '' and m.tried_at > now() - interval '1 day' order by m.tried_at desc limit 1$q$ into answer; exception when others then answer := null; end;
  return jsonb_build_object('clock', clock, 'sender', sender, 'ran', ran, 'site', site, 'answer', coalesce(answer, ''));
end $$;
revoke execute on function public.class_notice(), public.chat_notice(), public.class_mail_pack(boolean), public.class_mail_sweep(), public.class_mail_now(), public.class_mail_again(uuid), public.class_mail_take(uuid, uuid), public.class_mailed(uuid, uuid, boolean, text), public.class_mail_status(), public.class_mail_health() from public, anon, authenticated;
grant execute on function public.class_mail_sweep(), public.class_mail_now(), public.class_mail_again(uuid), public.class_mail_status(), public.class_mail_health() to authenticated;
grant execute on function public.class_mail_take(uuid, uuid), public.class_mailed(uuid, uuid, boolean, text) to anon, authenticated;
do $$ begin create extension if not exists pg_net; exception when others then raise notice 'pg_net is not available: %', sqlerrm; end $$;
do $$ begin
  create extension if not exists pg_cron;
  perform cron.schedule('class-mail-sweep', '* * * * *', 'select public.class_mail_sweep()');
exception when others then raise notice 'pg_cron is not available: %', sqlerrm; end $$;
insert into public.site_settings values ('mail_clock', now()::text) on conflict (key) do update set value = excluded.value;
notify pgrst, 'reload schema';

-- The table below the editor: everything should say "On".
with h as (select public.class_mail_health() j), c as (select count(*) filter (where mailed_at is not null and note <> 'skipped') sent, count(*) filter (where mailed_at is null and kind = '') waiting, (array_agg(note order by tried_at desc) filter (where mailed_at is null and note <> ''))[1] why from public.class_mails)
select "check", result from (
  select 1 n, 'Clock that sends the emails every minute' "check", case when (j->>'clock')::boolean then 'On' else 'OFF. Supabase > Integrations > Cron: turn it on, then run this file again' end result from h
  union all select 2, 'Part that calls the website', case when (j->>'sender')::boolean then 'On' else 'OFF. Supabase > Database > Extensions: turn on pg_net, then run this file again' end from h
  union all select 3, 'Reminder 10 minutes before each class', case when (j->>'clock')::boolean and (j->>'sender')::boolean then 'On' else 'OFF until the two lines above say On' end from h
  union all select 4, 'Website address', j->>'site' from h
  union all select 5, 'Emails to students until now', sent || ' sent, ' || waiting || ' waiting' from c
  union all select 6, 'Last problem', coalesce(nullif(j->>'answer', ''), why, 'None') from h, c
  union all select 7, 'Classes still to come', count(*)::text from public.class_items where kind = 'lesson' and due > now()) t order by n;
