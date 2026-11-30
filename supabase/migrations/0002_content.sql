-- F4: content schema. Answer keys live in scenario_keys (no client select policies).
-- Modules and lessons: readable by everyone for published rows (training content).
create table if not exists public.modules (
  id text primary key,
  title text not null,
  "order" int not null,
  est_minutes int,
  published boolean not null default true
);

create table if not exists public.lessons (
  id text primary key,
  module_id text not null references public.modules(id) on delete cascade,
  "order" int not null,
  title text not null,
  blocks jsonb not null,
  minutes int not null
);

-- Scenarios: client-facing columns only (no correct answer here).
create table if not exists public.scenarios (
  id text primary key,
  module_id text references public.modules(id) on delete cascade,
  channel text not null check (channel in ('whatsapp','email','sms','call','url')),
  is_phishing boolean not null,
  form text not null check (form in ('A','B','practice')),
  content jsonb not null,
  options_public jsonb not null,
  published boolean not null default true
);

-- Server-only answer keys. No select policies: only service role reads.
create table if not exists public.scenario_keys (
  scenario_id text primary key references public.scenarios(id) on delete cascade,
  correct_option text not null,
  feedback jsonb not null,
  red_flags jsonb not null
);

create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  scenario_id text not null references public.scenarios(id),
  chosen_option text not null,
  correct boolean not null,
  time_ms int,
  created_at timestamptz not null default now()
);

create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null check (type in ('pre','post')),
  form text not null check (form in ('A','B')),
  score int not null,
  completed_at timestamptz not null default now(),
  unique (user_id, type)
);

create table if not exists public.module_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_id text not null references public.modules(id),
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  score int,
  completed_at timestamptz,
  primary key (user_id, module_id)
);

create table if not exists public.certificates (
  id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  issued_at timestamptz not null default now(),
  score int not null
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  module_id text references public.modules(id),
  rating int check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);

create table if not exists public.official_domains (
  id uuid primary key default gen_random_uuid(),
  domain text unique not null,
  notes text,
  updated_by uuid references public.profiles(id)
);

alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.scenarios enable row level security;
alter table public.attempts enable row level security;
alter table public.assessments enable row level security;
alter table public.module_progress enable row level security;
alter table public.certificates enable row level security;
alter table public.feedback enable row level security;
alter table public.official_domains enable row level security;
alter table public.scenario_keys enable row level security;

drop policy if exists "read published modules" on public.modules;
create policy "read published modules" on public.modules for select using (published = true);

drop policy if exists "read lessons" on public.lessons;
create policy "read lessons" on public.lessons for select using (true);

drop policy if exists "read published scenarios" on public.scenarios;
create policy "read published scenarios" on public.scenarios for select using (published = true);

drop policy if exists "own attempts" on public.attempts;
create policy "own attempts" on public.attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own assessments read" on public.assessments;
create policy "own assessments read" on public.assessments for select using (auth.uid() = user_id);

drop policy if exists "own progress" on public.module_progress;
create policy "own progress" on public.module_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own certificates read" on public.certificates;
create policy "own certificates read" on public.certificates for select using (auth.uid() = user_id);

drop policy if exists "insert feedback" on public.feedback;
create policy "insert feedback" on public.feedback for insert with check (true);

drop policy if exists "read allowlist" on public.official_domains;
create policy "read allowlist" on public.official_domains for select using (true);
-- NOTE: add admin write policies (checking role = 'admin' via security-definer function) before F10.
-- scenario_keys: intentionally no policies, service role only.
