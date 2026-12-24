-- AMC 8 Practice: database for Supabase. Paste into Supabase > SQL Editor and run once.

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  is_teacher boolean not null default false,
  is_premium boolean not null default false,   -- set by hand after a student pays
  created_at timestamptz not null default now()
);

create table public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  problem_id text not null,
  choice text not null,
  correct boolean not null,
  seconds int,
  mode text not null default 'practice',      -- 'practice' or 'test'
  created_at timestamptz not null default now()
);
create index on public.attempts (user_id, created_at);

create table public.tests (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  total int not null,
  score int not null,
  seconds int,
  minutes int,
  items jsonb,                                 -- [[problem_id, choice], ...]
  created_at timestamptz not null default now()
);
create index on public.tests (user_id, created_at);

-- New sign-ups get a profile row automatically.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_teacher from public.profiles where id = auth.uid()), false)
$$;

-- Row level security: students see only their own rows, teachers see everyone's.
alter table public.profiles enable row level security;
alter table public.attempts enable row level security;
alter table public.tests enable row level security;

create policy "read own or teacher" on public.profiles for select using (id = auth.uid() or public.is_teacher());
create policy "teacher updates" on public.profiles for update using (public.is_teacher());
create policy "read own or teacher" on public.attempts for select using (user_id = auth.uid() or public.is_teacher());
create policy "insert own" on public.attempts for insert with check (user_id = auth.uid());
create policy "read own or teacher" on public.tests for select using (user_id = auth.uid() or public.is_teacher());
create policy "insert own" on public.tests for insert with check (user_id = auth.uid());

-- After you sign up yourself, make your account the teacher account:
-- update public.profiles set is_teacher = true where id = (select id from auth.users where email = 'YOUR EMAIL');

-- ---------- Adaptive AI problems (added for the Adaptive tab) ----------
-- Rows are written only by the server function (service role); students read their own, teachers read all.
create table public.ai_problems (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  topic text not null,
  sub text not null,
  level int not null check (level between 1 and 5),
  question text not null,
  choices jsonb not null,
  answer_index int not null,
  solution text not null,
  model text,
  created_at timestamptz not null default now()
);
create index on public.ai_problems (user_id, created_at);
alter table public.ai_problems enable row level security;
create policy "read own or teacher" on public.ai_problems for select using (user_id = auth.uid() or public.is_teacher());

-- ---------- Grants (run once; already applied on the live site on 2026-12-22) ----------
grant usage on schema public to authenticated, service_role;
grant select on public.profiles, public.attempts, public.tests, public.ai_problems to authenticated;
grant insert on public.attempts, public.tests to authenticated;
grant update on public.profiles to authenticated;
grant all on public.profiles, public.attempts, public.tests, public.ai_problems to service_role;
grant execute on function public.is_teacher() to authenticated;

-- Added in version 3.9: one row per AI request, so the daily limit counts failed and parallel requests too.
create table if not exists public.ai_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists ai_requests_user_time on public.ai_requests (user_id, created_at);
alter table public.ai_requests enable row level security;
grant all on public.ai_requests to service_role;

-- Added in version 5.0: remember which page a student joined from (amc8, amc10, aime, school, ...). Safe to run more than once.
alter table public.profiles add column if not exists track text;
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, track) values (new.id, new.raw_user_meta_data->>'full_name', left(coalesce(new.raw_user_meta_data->>'track', 'amc8'), 20));
  return new;
end $$;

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

-- Added in version 5.4: new sections (Math Kangaroo, CEMC, and any added later) can hold teachers' problems.
-- Safe to run more than once. It deletes no data: it only replaces the rule that lists the allowed sections.
alter table public.problems drop constraint if exists problems_track_check;
alter table public.problems add constraint problems_track_check check (track ~ '^[a-z0-9]{2,20}$');
notify pgrst, 'reload schema';

-- Added in version 5.5: adaptive problems in every section (same as adaptive-5.5.sql). Safe to run more than once.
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

-- Added in version 5.9: classrooms (same as classroom-5.9.sql). Safe to run more than once.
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

-- ---------- Added in version 6.0 ----------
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

-- ---------- Added in versions 6.2 to 6.6 ----------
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
