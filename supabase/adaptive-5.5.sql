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
