-- Version 5.9: a private classroom for each student (homework, lessons, notes, files and chat).
-- Paste all of it into Supabase > SQL Editor and press Run. Safe to run more than once. It deletes no data.

-- What a teacher posts in one student's classroom.
create table if not exists public.class_items (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('homework','classwork','lesson','notes','notice','report')),
  title text not null check (length(title) between 1 and 200),
  body text not null default '' check (length(body) <= 20000),
  link text not null default '' check (link = '' or (link ~ '^https?://' and length(link) <= 2000)),
  file text not null default '' check (length(file) <= 300),
  file_name text not null default '' check (length(file_name) <= 200),
  due timestamptz,                             -- when homework is due, or when a lesson starts
  minutes int check (minutes between 5 and 600), -- length of a lesson
  author_name text not null default '',
  created_at timestamptz not null default now(),
  -- the student's side: written only through hand_in()
  answer text not null default '' check (length(answer) <= 20000),
  answer_file text not null default '' check (length(answer_file) <= 300),
  answer_name text not null default '' check (length(answer_name) <= 200),
  handed_at timestamptz,
  -- the teacher's marking
  mark text not null default '' check (length(mark) <= 40),
  comment text not null default '' check (length(comment) <= 5000),
  marked_at timestamptz
);
create index if not exists class_items_student on public.class_items (student_id, created_at);
alter table public.class_items enable row level security;

-- The chat between one student and the teacher.
create table if not exists public.class_messages (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users on delete cascade,
  sender uuid references auth.users on delete set null,
  from_teacher boolean not null default false,
  sender_name text not null default '',
  body text not null default '' check (length(body) <= 4000),
  file text not null default '' check (length(file) <= 300),
  file_name text not null default '' check (length(file_name) <= 200),
  created_at timestamptz not null default now(),
  seen_at timestamptz,
  mailed_at timestamptz,
  mail_tries int not null default 0,
  check (body <> '' or file <> '')
);
create index if not exists class_messages_student on public.class_messages (student_id, created_at);
alter table public.class_messages enable row level security;

-- A student sees only their own classroom. Teachers see all of them. Only teachers post, change or remove items.
drop policy if exists "own classroom or teacher" on public.class_items;
create policy "own classroom or teacher" on public.class_items for select to authenticated using (student_id = (select auth.uid()) or (select public.is_teacher()));
drop policy if exists "teacher writes" on public.class_items;
create policy "teacher writes" on public.class_items for all to authenticated using ((select public.is_teacher())) with check ((select public.is_teacher()));
drop policy if exists "own chat or teacher" on public.class_messages;
create policy "own chat or teacher" on public.class_messages for select to authenticated using (student_id = (select auth.uid()) or (select public.is_teacher()));
drop policy if exists "write in own chat or teacher" on public.class_messages;
create policy "write in own chat or teacher" on public.class_messages for insert to authenticated with check (student_id = (select auth.uid()) or (select public.is_teacher()));
-- Messages cannot be changed or deleted from the website, so the record stays complete.
revoke all on public.class_items, public.class_messages from anon, authenticated;
grant select, insert, update, delete on public.class_items to authenticated;
grant select on public.class_messages to authenticated;
grant insert (student_id, body, file, file_name) on public.class_messages to authenticated;
grant all on public.class_items, public.class_messages to service_role;

-- The database fills in who wrote a message, so nobody can write in another name. At most 40 messages an hour for a student.
create or replace function public.class_message_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
declare who public.profiles;
begin
  select * into who from public.profiles where id = auth.uid();
  new.sender := auth.uid(); new.from_teacher := coalesce(who.is_teacher, false); new.sender_name := left(coalesce(who.full_name, ''), 80);
  new.created_at := now(); new.seen_at := null; new.mailed_at := null; new.mail_tries := 0;
  if new.file <> '' and split_part(new.file, '/', 1) <> new.student_id::text then raise exception 'That file is not in this classroom.'; end if;
  if not new.from_teacher and (select count(*) from public.class_messages m where m.student_id = new.student_id and not m.from_teacher and m.created_at > now() - interval '1 hour') >= 40 then
    raise exception 'That is a lot of messages. Please wait a little and try again.'; end if;
  return new;
end $$;
drop trigger if exists class_message_stamp on public.class_messages;
create trigger class_message_stamp before insert on public.class_messages for each row execute function public.class_message_stamp();
create or replace function public.class_item_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then new.author_name := left(coalesce((select full_name from public.profiles where id = auth.uid()), ''), 80); end if;
  return new;
end $$;
drop trigger if exists class_item_stamp on public.class_items;
create trigger class_item_stamp before insert on public.class_items for each row execute function public.class_item_stamp();

-- A student hands in homework or classwork. It can be handed in again until the teacher has marked it.
create or replace function public.hand_in(item uuid, answer text, file text, file_name text) returns timestamptz
language plpgsql security definer set search_path = public as $$
declare t timestamptz;
begin
  if coalesce(file, '') <> '' and split_part(file, '/', 1) <> auth.uid()::text then raise exception 'That file is not in your classroom.'; end if;
  update public.class_items i set answer = left(coalesce(hand_in.answer, ''), 20000), answer_file = coalesce(hand_in.file, ''), answer_name = left(coalesce(hand_in.file_name, ''), 200), handed_at = now()
    where i.id = item and i.student_id = auth.uid() and i.kind in ('homework','classwork') and i.marked_at is null returning i.handed_at into t;
  if t is null then raise exception 'This work can no longer be changed.'; end if;
  return t;
end $$;
-- Marks the other side's messages as read.
create or replace function public.seen_messages(student uuid) returns void
language sql security definer set search_path = public as $$
  update public.class_messages set seen_at = now() where student_id = student and seen_at is null
    and ((public.is_teacher() and not from_teacher) or (student = auth.uid() and from_teacher and not public.is_teacher()));
$$;
-- Used by api/notify.js to email a student's message to the teacher once. At most three tries for each message.
create or replace function public.claim_mail(msg uuid) returns table (body text, file_name text, student_name text, track text, student_id uuid)
language sql security definer set search_path = public as $$
  with m as (update public.class_messages c set mail_tries = c.mail_tries + 1 where c.id = msg and c.sender = auth.uid() and not c.from_teacher and c.mailed_at is null and c.mail_tries < 3 returning c.*)
  select m.body, m.file_name, m.sender_name, coalesce(p.track, 'amc8'), m.student_id from m left join public.profiles p on p.id = m.student_id;
$$;
create or replace function public.mail_done(msg uuid) returns void
language sql security definer set search_path = public as $$
  update public.class_messages set mailed_at = now() where id = msg and sender = auth.uid() and mailed_at is null and mail_tries > 0;
$$;
revoke execute on function public.hand_in(uuid, text, text, text), public.seen_messages(uuid), public.claim_mail(uuid), public.mail_done(uuid) from public, anon;
grant execute on function public.hand_in(uuid, text, text, text), public.seen_messages(uuid), public.claim_mail(uuid), public.mail_done(uuid) to authenticated;

-- Files: private. Each student has a folder with their own id; only that student and teachers can open it.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('classroom', 'classroom', false, 10485760, '{application/pdf,image/png,image/jpeg,image/webp}')
on conflict (id) do nothing;
drop policy if exists "classroom files: read" on storage.objects;
create policy "classroom files: read" on storage.objects for select to authenticated
  using (bucket_id = 'classroom' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.is_teacher())));
drop policy if exists "classroom files: add" on storage.objects;
create policy "classroom files: add" on storage.objects for insert to authenticated
  with check (bucket_id = 'classroom' and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.is_teacher())));
drop policy if exists "classroom files: teacher removes" on storage.objects;
create policy "classroom files: teacher removes" on storage.objects for delete to authenticated
  using (bucket_id = 'classroom' and (select public.is_teacher()));
notify pgrst, 'reload schema';
