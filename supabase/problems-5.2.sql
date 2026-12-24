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
