-- Everything the website needs from version 5.2 to 6.0, in one file.
-- Supabase > SQL Editor > paste all of this > Run. You can run it again at any time: it deletes no data.
alter table public.profiles add column if not exists track text;

-- ==================== problems-5.2.sql ====================
-- Added in version 5.2: problems you write yourself in Admin > Problems. Safe to run more than once.
create table if not exists public.problems (
  id text primary key check (id ~ '^[a-z0-9]{2,4}-u[a-z0-9]{4,20}$'),
  track text not null check (track ~ '^[a-z0-9]{2,20}$'),   -- the section, such as amc8 or kangaroo
  topic text not null check (length(topic) between 1 and 80),
  sub text not null check (length(sub) between 1 and 80),
  diff int not null default 2 check (diff between 1 and 3),
  kind text not null default 'choice' check (kind in ('choice','number','proof')),
  question text not null check (length(question) between 1 and 8000),
  choices jsonb not null default '[]',
  answer text not null default '',            -- position of the right choice (0 = A), or the number
  solution text not null default '',
  hint text not null default '',
  image text not null default '',
  uses text[] not null default '{practice,sheet,test}',
  live boolean not null default true,         -- false = hidden from students
  author uuid default auth.uid() references auth.users on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists problems_track on public.problems (track, created_at);
alter table public.problems enable row level security;

-- Students read only the visible problems of their own section. Only teachers can write.
drop policy if exists "own section or teacher" on public.problems;
create policy "own section or teacher" on public.problems for select to authenticated using (
  public.is_teacher() or (live and track = (select coalesce(p.track, 'amc8') from public.profiles p where p.id = auth.uid())));
drop policy if exists "teacher writes" on public.problems;
create policy "teacher writes" on public.problems for all to authenticated using (public.is_teacher()) with check (public.is_teacher());
grant select, insert, update, delete on public.problems to authenticated;
grant all on public.problems to service_role;

-- Pictures for the problems. Anyone with a picture's address can see it; only teachers can add or remove one.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('problem-images', 'problem-images', true, 3000000, '{image/png,image/jpeg,image/webp}')
on conflict (id) do nothing;
drop policy if exists "teachers manage problem images" on storage.objects;
create policy "teachers manage problem images" on storage.objects for all to authenticated
  using (bucket_id = 'problem-images' and public.is_teacher())
  with check (bucket_id = 'problem-images' and public.is_teacher());
notify pgrst, 'reload schema';

-- ==================== sections-5.4.sql ====================
-- Added in version 5.4: new sections (Math Kangaroo, CEMC, and any added later) can hold teachers' problems.
-- Safe to run more than once. It deletes no data: it only replaces the rule that lists the allowed sections.
alter table public.problems drop constraint if exists problems_track_check;
alter table public.problems add constraint problems_track_check check (track ~ '^[a-z0-9]{2,20}$');
notify pgrst, 'reload schema';

-- ==================== adaptive-5.5.sql ====================
-- Version 5.5: adaptive problems in every section. Safe to run more than once. It deletes nothing.
create table if not exists public.ai_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists ai_requests_user_time on public.ai_requests (user_id, created_at);
alter table public.ai_requests enable row level security;

alter table public.ai_problems add column if not exists track text not null default 'amc8';
alter table public.ai_problems add column if not exists kind text not null default 'choice';
alter table public.ai_problems add column if not exists answer numeric;
alter table public.ai_problems add column if not exists hint text;

grant select on public.ai_problems to authenticated;
grant all on public.ai_problems, public.ai_requests to service_role;
notify pgrst, 'reload schema';

-- ==================== classroom-5.9.sql ====================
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

-- ==================== calendar-board-6.0.sql ====================
-- Version 6.0: time zone, plan of each student, class calendar and whiteboard. Safe to run more than once. It deletes no data.

-- The student's time zone, and the plan that shows at the top of their Home page. Only a teacher changes the plan.
alter table public.profiles add column if not exists time_zone text not null default '';
alter table public.profiles add column if not exists plan_classes text not null default '';
alter table public.profiles add column if not exists plan_until date;
create or replace function public.set_time_zone(zone text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from pg_catalog.pg_timezone_names where name = zone) then raise exception 'This time zone is not known.'; end if;
  update public.profiles set time_zone = zone where id = auth.uid();
end $$;

-- Boards that a teacher posts in the classroom, and the number of pages the board of a class starts with.
alter table public.class_items drop constraint if exists class_items_kind_check;
alter table public.class_items add constraint class_items_kind_check check (kind in ('homework','classwork','lesson','notes','notice','report','board'));
alter table public.class_items add column if not exists pages int not null default 5 check (pages between 1 and 30);
create index if not exists class_items_due on public.class_items (due) where kind = 'lesson';

-- One board for each class. A board without a class belongs to the teacher only.
create table if not exists public.boards (
  id uuid primary key default gen_random_uuid(),
  item_id uuid unique references public.class_items on delete set null,
  student_id uuid references auth.users on delete cascade,
  title text not null default '' check (length(title) <= 200),
  pages int not null default 5 check (pages between 1 and 30),
  page_now int not null default 1,        -- the page the teacher is on; the student's screen follows it
  first_at timestamptz,                   -- first drawing since the board was last empty
  resets int not null default 0,
  created_at timestamptz not null default now()
);
create sequence if not exists public.board_rev;
create table if not exists public.board_strokes (
  id uuid primary key,
  board_id uuid not null references public.boards on delete cascade,
  page int not null,
  data jsonb not null,
  gone boolean not null default false,    -- rubbed out
  rev bigint not null,
  by_teacher boolean not null default false
);
create index if not exists board_strokes_rev on public.board_strokes (board_id, rev);
-- What was on a board when its 24 hours were over. Only teachers can open it.
create table if not exists public.board_saved (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references auth.users on delete set null,
  student_name text not null default '',
  title text not null default '',
  class_at timestamptz,
  pages int not null,
  strokes jsonb not null,
  saved_at timestamptz not null default now(),
  token uuid not null default gen_random_uuid(),
  mail_tries int not null default 0,
  tried_at timestamptz,
  claimed_at timestamptz,
  mailed_at timestamptz
);
create table if not exists public.site_settings (key text primary key, value text not null);
insert into public.site_settings values ('site_url', 'https://www.subarnaghosh.com') on conflict (key) do nothing;

alter table public.boards enable row level security;
alter table public.board_strokes enable row level security;
alter table public.board_saved enable row level security;
alter table public.site_settings enable row level security;
revoke all on public.boards, public.board_strokes, public.board_saved, public.site_settings from anon, authenticated;
revoke all on sequence public.board_rev from anon, authenticated;
grant select on public.boards to authenticated;
grant select, delete on public.board_saved to authenticated;
grant all on public.boards, public.board_strokes, public.board_saved, public.site_settings to service_role;
drop policy if exists "teachers see boards" on public.boards;
create policy "teachers see boards" on public.boards for select to authenticated using ((select public.is_teacher()));
drop policy if exists "teachers see saved boards" on public.board_saved;
create policy "teachers see saved boards" on public.board_saved for select to authenticated using ((select public.is_teacher()));
drop policy if exists "teachers remove saved boards" on public.board_saved;
create policy "teachers remove saved boards" on public.board_saved for delete to authenticated using ((select public.is_teacher()));

-- Who may use a board now: a teacher always; the student of the class from 5 minutes before it until 5 minutes after it.
create or replace function public.board_access(board uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_teacher() or exists (select 1 from public.boards b join public.class_items i on i.id = b.item_id
    where b.id = board and i.kind = 'lesson' and i.student_id = auth.uid()
      and now() between i.due - interval '5 minutes' and i.due + make_interval(mins => coalesce(i.minutes, 60) + 5));
$$;
-- Opens the board of a class and makes it the first time.
create or replace function public.board_open(item uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare i public.class_items; b uuid;
begin
  select * into i from public.class_items where id = item and kind = 'lesson' and due is not null and (student_id = auth.uid() or public.is_teacher());
  if i.id is null then raise exception 'This class was not found.'; end if;
  if not public.is_teacher() then
    if now() < i.due - interval '5 minutes' then raise exception 'The board opens 5 minutes before the class.'; end if;
    if now() > i.due + make_interval(mins => coalesce(i.minutes, 60) + 5) then raise exception 'This class is over, so its board is closed.'; end if;
  end if;
  insert into public.boards (item_id, student_id, title, pages) values (i.id, i.student_id, i.title, i.pages) on conflict (item_id) do nothing;
  select id into b from public.boards where item_id = i.id;
  return b;
end $$;
create or replace function public.board_make(name text, page_count int) returns uuid
language plpgsql security definer set search_path = public as $$
declare b uuid;
begin
  if not public.is_teacher() then raise exception 'Not allowed'; end if;
  insert into public.boards (title, pages) values (left(name, 200), greatest(1, least(30, page_count))) returning id into b;
  return b;
end $$;
-- When the 24 hours of a board are over: counted from the start of its class, or from the first drawing if that is later.
create or replace function public.board_ends(b public.boards) returns timestamptz
language sql stable security definer set search_path = public as $$
  select greatest(b.first_at, (select due from public.class_items where id = b.item_id)) + interval '24 hours' where b.first_at is not null;
$$;
-- Sends this person's changes and returns everything that is new since "since". Both sides call it about once a second.
create or replace function public.board_sync(board uuid, since bigint, changes jsonb default '[]', page int default null, page_count int default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare b public.boards; t boolean := public.is_teacher(); c jsonb; i public.class_items; news jsonb;
begin
  if not public.board_access(board) then raise exception 'BOARD_CLOSED'; end if;
  if jsonb_array_length(changes) > 0 or page is not null or page_count is not null then
    -- The lock keeps the numbering in order when two people draw at the same moment.
    select * into b from public.boards where id = board for update;
    if jsonb_array_length(changes) > 300 then raise exception 'Too many changes at once.'; end if;
    for c in select * from jsonb_array_elements(changes) loop
      if (c->>'page')::int not between 1 and 30 or length((c->'d')::text) > 200000 then raise exception 'This drawing is too large.'; end if;
      insert into public.board_strokes as s (id, board_id, page, data, gone, rev, by_teacher)
        values ((c->>'id')::uuid, board, (c->>'page')::int, c->'d', coalesce((c->>'gone')::boolean, false), nextval('public.board_rev'), t)
        on conflict (id) do update set gone = excluded.gone, data = excluded.data, rev = excluded.rev where s.board_id = board;
    end loop;
    if jsonb_array_length(changes) > 0 and (select count(*) from public.board_strokes s where s.board_id = board) > 30000 then raise exception 'This board is full.'; end if;
    update public.boards set first_at = case when jsonb_array_length(changes) > 0 then coalesce(first_at, now()) else first_at end,
      page_now = case when t and board_sync.page is not null then greatest(1, least(30, board_sync.page)) else page_now end,
      pages = case when t and page_count is not null then greatest(1, least(30, page_count)) else pages end where id = board;
  end if;
  select * into b from public.boards where id = board;
  select * into i from public.class_items where id = b.item_id;
  select coalesce(jsonb_agg(jsonb_build_object('id', s.id, 'page', s.page, 'd', s.data, 'gone', s.gone, 'rev', s.rev) order by s.rev), '[]') into news
    from public.board_strokes s where s.board_id = board and s.rev > since and (since > 0 or not s.gone);
  return jsonb_build_object('now', now(), 'title', b.title, 'pages', b.pages, 'page', b.page_now, 'resets', b.resets, 'ends', public.board_ends(b), 'strokes', news, 'student', b.student_id,
    'name', (select full_name from public.profiles where id = b.student_id), 'starts', i.due, 'closes', i.due + make_interval(mins => coalesce(i.minutes, 60) + 5), 'link', i.link);
end $$;

-- Every 5 minutes: boards whose 24 hours are over are saved and emptied, and the website is asked to email them.
create or replace function public.board_sweep() returns int
language plpgsql security definer set search_path = public as $$
declare b public.boards; s jsonb; n int := 0; r public.board_saved; site text;
begin
  for b in select * from public.boards x where x.first_at is not null and public.board_ends(x) < now() for update skip locked loop
    select jsonb_agg(jsonb_build_object('page', k.page, 'd', k.data) order by k.page, k.data->'z') into s from public.board_strokes k where k.board_id = b.id and not k.gone;
    if s is not null then
      insert into public.board_saved (student_id, student_name, title, class_at, pages, strokes)
        values (b.student_id, coalesce((select full_name from public.profiles where id = b.student_id), ''), b.title, (select due from public.class_items where id = b.item_id), b.pages, s);
    end if;
    delete from public.board_strokes where board_id = b.id;
    update public.boards set first_at = null, page_now = 1, resets = resets + 1 where id = b.id; n := n + 1;
  end loop;
  select value into site from public.site_settings where key = 'site_url';
  for r in select * from public.board_saved x where x.mailed_at is null and x.mail_tries < 20 and x.saved_at > now() - interval '7 days'
      and (x.tried_at is null or x.tried_at < now() - least(interval '6 hours', interval '5 minutes' * power(2, x.mail_tries))) order by x.saved_at limit 5 for update skip locked loop
    begin
      execute 'select net.http_post(url := $1, body := $2, headers := $3, timeout_milliseconds := 25000)' using site || '/api/boards', jsonb_build_object('id', r.id, 'token', r.token), '{"content-type":"application/json"}'::jsonb;
      update public.board_saved set mail_tries = mail_tries + 1, tried_at = now() where id = r.id;
    exception when others then raise warning 'board mail: %', sqlerrm; end;
  end loop;
  return n;
end $$;
-- Used by api/boards.js. Each saved board has its own secret token, so nobody else can read one.
create or replace function public.board_take(saved uuid, secret uuid) returns jsonb
language sql security definer set search_path = public as $$
  with x as (update public.board_saved set claimed_at = now() where id = saved and token = secret and mailed_at is null and (claimed_at is null or claimed_at < now() - interval '2 minutes') returning *)
  select jsonb_build_object('title', title, 'student', student_name, 'class_at', class_at, 'pages', pages, 'strokes', strokes, 'zone', (select time_zone from public.profiles where is_teacher and time_zone <> '' order by created_at limit 1)) from x;
$$;
create or replace function public.board_mailed(saved uuid, secret uuid, ok boolean) returns void
language sql security definer set search_path = public as $$
  update public.board_saved set mailed_at = case when ok then now() end, claimed_at = case when ok then claimed_at end where id = saved and token = secret and mailed_at is null;
$$;
create or replace function public.set_site(url text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.is_teacher() and url ~ '^https://[a-z0-9.-]+$' then insert into public.site_settings values ('site_url', url) on conflict (key) do update set value = excluded.value; end if;
end $$;
revoke execute on function public.set_time_zone(text), public.board_access(uuid), public.board_open(uuid), public.board_make(text, int), public.board_ends(public.boards), public.board_sync(uuid, bigint, jsonb, int, int), public.board_sweep(), public.board_take(uuid, uuid), public.board_mailed(uuid, uuid, boolean), public.set_site(text) from public, anon, authenticated;
grant execute on function public.set_time_zone(text), public.board_access(uuid), public.board_open(uuid), public.board_make(text, int), public.board_sync(uuid, bigint, jsonb, int, int), public.board_sweep(), public.set_site(text) to authenticated;
grant execute on function public.board_take(uuid, uuid), public.board_mailed(uuid, uuid, boolean) to anon, authenticated;

-- The clock that runs board_sweep every 5 minutes, and the live pen. If Supabase refuses one of these, the rest still works.
do $$ begin create extension if not exists pg_net; exception when others then raise notice 'pg_net is not available: %', sqlerrm; end $$;
do $$ begin
  create extension if not exists pg_cron;
  perform cron.schedule('board-sweep', '*/5 * * * *', 'select public.board_sweep()');
exception when others then raise notice 'pg_cron is not available: %', sqlerrm; end $$;
do $$ begin
  drop policy if exists "board: listen" on realtime.messages;
  create policy "board: listen" on realtime.messages for select to authenticated using (realtime.topic() ~ '^board:[0-9a-f-]{36}$' and public.board_access(substr(realtime.topic(), 7)::uuid));
  drop policy if exists "board: draw" on realtime.messages;
  create policy "board: draw" on realtime.messages for insert to authenticated with check (realtime.topic() ~ '^board:[0-9a-f-]{36}$' and public.board_access(substr(realtime.topic(), 7)::uuid));
exception when others then raise notice 'The live pen is not available: %', sqlerrm; end $$;
notify pgrst, 'reload schema';
