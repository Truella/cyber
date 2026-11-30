-- F4 follow-up: sources attached to lessons (see docs/sources.md).
alter table public.lessons add column if not exists sources jsonb not null default '[]';
