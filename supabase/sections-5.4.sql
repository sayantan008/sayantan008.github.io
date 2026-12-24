-- Added in version 5.4: new sections (Math Kangaroo, CEMC, and any added later) can hold teachers' problems.
-- Safe to run more than once. It deletes no data: it only replaces the rule that lists the allowed sections.
alter table public.problems drop constraint if exists problems_track_check;
alter table public.problems add constraint problems_track_check check (track ~ '^[a-z0-9]{2,20}$');
notify pgrst, 'reload schema';
