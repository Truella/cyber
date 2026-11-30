# Build Plan: Feature by Feature

Companion to `PRD.md` and `SCOPE_PLAN.md`. Each feature has tasks, acceptance criteria, dependencies and a size (S, M, L). Build in the order shown. Do not start a feature until the previous one's acceptance criteria pass.

Size guide: **S** = a few focused sittings, **M** = about a week of part-time work, **L** = one to two weeks of part-time work. Adjust to your real deadline.

---

## 0. Ground Rules

- One GitHub issue per task, one pull request per feature, small commits (`feat:`, `fix:`, `test:`, `docs:`).
- `main` is always deployable. Work on `feat/<name>` branches.
- Every PR must pass lint, type-check and tests (CI).
- Every inspector rule ships with a unit test. Every database table ships with row-level security.
- No secrets in the repo. Use `.env.local` and the host's environment settings.

### Suggested repo layout
```
phishwise/
  app/                      # Next.js App Router pages and route handlers
    (public)/inspect/       # link inspector page (no sign-in)
    (auth)/                 # sign in, sign up
    (app)/dashboard/        # student progress
    (app)/modules/[id]/     # lesson and scenario player
    (app)/assessment/       # pre and post tests
    (app)/certificate/      # certificate view
    admin/                  # admin tools
    verify/[code]/          # public certificate verification
    api/inspect-link/       # POST: inspector
    api/assessment/         # POST: server-side scoring
    api/certificate/        # POST: issue certificate
  lib/
    inspector/              # framework-free link inspector (the core)
      index.ts  rules/*.ts  psl.ts  explain.ts
      __tests__/
    supabase/               # client and server helpers
    scoring/                # assessment scoring helpers
  content/                  # seed JSON: modules, lessons, scenarios (forms A, B, practice)
  supabase/
    migrations/             # SQL migrations
    seed.sql
  tests/e2e/                # Playwright flows
  docs/                     # PRD, plans, decisions log, test evidence
  .github/workflows/ci.yml
```

### Suggested stack
Next.js (App Router), TypeScript, Tailwind CSS, Supabase (Auth, Postgres, Storage), Vitest, Playwright, `tldts` for the Public Suffix List, `zod` for validation.

---

## F0. Project Setup (S)

**Tasks**
- Create the GitHub repo, enable branch protection on `main`.
- Scaffold Next.js with TypeScript and Tailwind. Add ESLint, Prettier, Vitest.
- Add CI workflow: install, lint, type-check, unit tests.
- Create a Supabase project. Add `.env.example` (never commit real keys).
- Add `docs/decisions.md` to log design decisions and the survey finding behind each.

**Done when:** a blank page deploys from `main`, CI is green, and a teammate can clone and run it from the README.

---

## F1. Link Inspector Core Library (M) **[BUILD FIRST]**

The most evidence-backed feature and the one the defence demo hinges on.

**Tasks**
1. `normalise(input)`: trim, add scheme if missing, parse with `URL`, reject empty or oversize input (set a length limit).
2. `extractHost(url)`: hostname, userinfo present, port, trailing dot, lowercase.
3. `decodeHost(host)`: punycode to Unicode, detect mixed scripts.
4. `registeredDomain(host)`: use `tldts` (ICANN suffixes only, no private suffixes unless you decide otherwise).
5. Official-domain check against an injected allowlist (array passed in, not fetched inside the library).
6. Rules, each a small pure function returning `{ id, severity, message, evidence }`:
   - `officialNameAsSubdomain`
   - `userinfoTrick`
   - `lookalikeOfOfficial` (edit distance, character swaps, added words like `portal`, `login`, `secure`)
   - `homograph`
   - `ipHost`
   - `urlShortener` (maintain a small list)
   - `suspiciousPathKeywords`
   - `deepSubdomains`
   - `noHttps`
   - `onAllowlist` (positive signal)
7. `inspect(input, allowlist)` returns `{ verdict, registeredDomain, host, flags[], notes[], explanation }`.
8. `explain()` builds plain-language text per flag (short, student-friendly, no jargon).

**Acceptance criteria**
- All 8 core test cases in `PRD.md` Section 7.4 pass.
- A labelled set of at least 50 URLs is in `lib/inspector/__tests__/dataset.json` with a script that prints agreement and any "no red flags" mistakes.
- No network calls anywhere in the library (add a test that fails if `fetch` is called).
- Never returns the word "safe" (add a test).
- Library has zero React or Next imports.

**Depends on:** F0.

---

## F2. Link Inspector Page and API (S)

**Tasks**
- `POST /api/inspect-link` with `zod` validation, length limit, and simple rate limiting.
- Public page `/inspect`: input box, "Check link" button, result card showing the registered domain highlighted inside the full host, verdict badge, flag list with severity, and the reminder line.
- Verdict shown with an icon and text, not colour alone.
- Visible privacy note: "We do not visit or store this link."
- Load the allowlist from the `official_domains` table (falls back to a constant until the table exists).

**Acceptance criteria**
- Works on a 360 px screen with no sign-in.
- The Item 15 URL highlights `account-check.com` as the real domain.
- Rate limit returns a clear message, not a crash.

**Depends on:** F1.

---

## F3. Authentication and Profiles (M)

**Tasks**
- Supabase Auth: email and Google sign-in.
- Consent screen before account creation; store `consent_at`.
- `profiles` table with `display_name`, `level`, `role`.
- Row-level security: users read and update only their own profile.
- Account deletion route that removes the user and linked rows (cascade).
- Route protection for `(app)` pages; `admin` pages require `role = 'admin'`.

**Acceptance criteria**
- A new user can register, sign in, sign out and delete the account.
- Another user's profile cannot be read (prove with a test).
- Admin routes return 403 for students.

**Depends on:** F0.

---

## F4. Content Schema and Seed Data (M)

**Tasks**
- Migrations for `modules`, `lessons`, `scenarios`, `module_progress`, `attempts`, `assessments`, `certificates`, `feedback`, `official_domains`.
- Store the answer key separately from what the client receives for assessment items (see the note below).
- Seed M1 to M3 first (lessons plus scenarios), then the rest as you author them.
- Author at least: 8 practice scenarios per module for M2, M3 and M4, 5 scenarios each for Forms A and B, and a mix of genuine and fraudulent items.
- Validate every scenario JSON against a `zod` schema at seed time.

**Answer-key note.** For practice scenarios, the client can receive feedback after answering. For Forms A and B, never send `correct` to the client. Score on the server (`/api/assessment`) so students cannot read answers from the network tab.

**Acceptance criteria**
- `supabase db reset` rebuilds the schema and seed from scratch.
- Seed validation fails loudly on a malformed scenario.
- Forms A and B contain the same number of items with matching difficulty and topic spread (document the mapping in `docs/`).

**Depends on:** F0, F3.

---

## F5. Lesson Viewer and Module Progress (M)

**Tasks**
- Module list with status (not started, in progress, completed).
- Lesson player: step through content blocks, next and back, save position.
- Mobile-first layout, large tap targets, readable type.
- Mark a module complete when its lessons and practice are done.

**Acceptance criteria**
- Leave mid-lesson, sign in later, resume at the same place.
- Progress is stored per user and protected by RLS.

**Depends on:** F3, F4.

---

## F6. Scenario Engine (L)

**Tasks**
- Renderers for `whatsapp` (chat bubbles), `sms`, `email` (headers plus body), `call` (script), `url` (address bar view).
- Answer options with tap targets; optional "tap the suspicious part" interaction for email and URL scenarios.
- After answering: correctness, explanation, red-flag list, and a "STOP, CHECK, VERIFY" reminder.
- Embed the link inspector into URL scenarios ("try it yourself").
- Save each attempt to `attempts`.
- Include legitimate scenarios (M7) so students practise trusting genuine messages.

**Acceptance criteria**
- All five channels render correctly on a 360 px screen.
- Feedback is shown for every option, including the wrong ones.
- Attempts are saved and readable only by their owner.

**Depends on:** F4, F5, F2 (for the embedded inspector).

---

## F7. Pre-test and Post-test (M)

**Tasks**
- Random Form A or B assignment for the pre-test; the post-test uses the opposite form.
- `POST /api/assessment` scores on the server and stores the result.
- Pre-test available once; post-test unlocks after M1 to M7.
- Results screen shows the score and which topics were missed (no correct answers leaked before submit).

**Acceptance criteria**
- Pre and post forms always differ for a given user.
- Network inspection shows no answer keys before submission.
- Scores save to `assessments` with type, form and timestamp.

**Depends on:** F4, F6.

---

## F8. Progress Dashboard (S)

**Tasks**
- Student home: completed modules, pre-score, post-score (when present), next recommended module.
- Simple badges per module. No leaderboards.

**Acceptance criteria:** the dashboard reflects real progress after completing a module without a manual refresh.

**Depends on:** F5, F7.

---

## F9. Completion Certificate (M) **[SURVEY 2]**

**Tasks**
- Eligibility rule: M1 to M7 complete and post-test at or above the pass mark (default 70%).
- Generate a PDF server-side with display name, date, a unique code and the wording "Certificate of completion, non-credit, not accredited by LASU".
- Store the PDF in Storage; save the record in `certificates`.
- Public `/verify/[code]` page shows name, date and valid or invalid, and nothing else.

**Acceptance criteria**
- A user below the pass mark cannot get a certificate.
- The verification page exposes no other personal data.
- A wrong code shows "invalid", not an error.

**Depends on:** F7, F8.

---

## F10. Admin Tools (M)

**Tasks**
- Admin-only area: list, create, edit and unpublish scenarios and lessons.
- Manage the `official_domains` allowlist.
- Aggregate statistics: registrations, completions, mean pre and post scores, most-missed scenarios.

**Acceptance criteria**
- Edits appear to students without redeploying.
- Statistics are aggregates only; no individual answers exposed.

**Depends on:** F4, F7.

---

## F11. Module Feedback and How-to-Report Page (S)

**Tasks**
- 1 to 5 rating and optional comment after each module.
- Static "How to report a suspicious message" page. Add the LASU ICT contact only after it is confirmed.

**Acceptance criteria:** feedback saves; page is reachable from the footer and from M2 and M3.

**Depends on:** F5.

---

## F12. Deployment and Hardening (S)

**Tasks**
- Deploy to a free-tier host; set environment variables.
- Security pass: check RLS on every table, rate limits, input length limits, headers.
- Accessibility pass: contrast, tap targets, alt text, keyboard navigation.
- Performance pass: check load on a throttled mobile connection.

**Acceptance criteria:** a checklist in `docs/hardening.md` is completed and linked in the report's testing section.

**Depends on:** F2 to F11.

---

## F13. Testing and Evidence Collection (M)

Run alongside the build, then finalise.

**Tasks**
- Unit tests for inspector and scoring.
- A few Playwright flows: sign up, take pre-test, finish a module, inspect a link, certificate.
- Functional test table: ID, steps, expected, actual, pass or fail.
- Pilot (if time allows): 10 to 20 students, SUS questionnaire, pre/post scores with anonymous codes.
- Screenshots of every main screen for Chapter 4.7.

**Done when:** you can fill Chapter 4.7 with real numbers and screenshots.

---

## F14. AI Message Explainer (M) **[OPTIONAL, SURVEY 2]**

Build only if F1 to F12 are finished and Survey 2 supports it. See `SCOPE_PLAN.md`.

**Tasks**
- Server route `/api/explain-message` behind an LLM adapter.
- Client-side redaction of OTP, PIN and account-number patterns, with a warning.
- Extract URLs, run the inspector, pass results into the prompt as ground truth.
- Structured JSON output validated with `zod`; reject any response containing a "safe" verdict.
- Treat pasted text as untrusted (system prompt forbids following instructions inside it).
- Per-user and global rate limits; daily cost cap with an environment-controlled kill switch.
- Build a 30 to 50 message labelled test set and an evaluation script.

**Acceptance criteria**
- With the AI disabled, the rest of the app is unaffected.
- The evaluation script reports agreement and the dangerous-error rate.

**Depends on:** F1, F2.

---

## Suggested Build Order (summary)

| Step | Feature | Size |
|---|---|---|
| 1 | F0 Setup | S |
| 2 | F1 Inspector library | M |
| 3 | F2 Inspector page and API | S |
| 4 | F3 Auth and profiles | M |
| 5 | F4 Content schema and seed | M |
| 6 | F5 Lesson viewer and progress | M |
| 7 | F6 Scenario engine | L |
| 8 | F7 Pre and post tests | M |
| 9 | F8 Dashboard | S |
| 10 | F9 Certificate | M |
| 11 | F10 Admin tools | M |
| 12 | F11 Feedback and report page | S |
| 13 | F12 Deployment and hardening | S |
| 14 | F13 Testing and evidence | M |
| 15 | F14 AI explainer (optional) | M |

**Fast demo path:** F0, F1, F2 alone give a working, defensible demo of the link inspector. Add F3 to F8 for the training experience. F9 to F11 are polish.

---

## Appendix A: Starter SQL (adapt before use)

```sql
-- profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  level text check (level in ('100','200','300','400','500')),
  role text not null default 'student' check (role in ('student','admin')),
  created_at timestamptz not null default now(),
  consent_at timestamptz
);
alter table public.profiles enable row level security;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

-- modules and lessons (readable by signed-in users)
create table public.modules (
  id text primary key, title text not null, "order" int not null,
  est_minutes int, published boolean not null default true
);
create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id text not null references public.modules(id) on delete cascade,
  "order" int not null, content jsonb not null
);

-- scenarios (answer key kept out of the client-facing columns for assessment forms)
create table public.scenarios (
  id text primary key,
  module_id text references public.modules(id),
  channel text not null check (channel in ('whatsapp','email','sms','call','url')),
  is_phishing boolean not null,
  form text not null check (form in ('A','B','practice')),
  content jsonb not null,
  options_public jsonb not null,   -- ids and text only
  published boolean not null default true
);
create table public.scenario_keys (   -- server-only; no select policy for clients
  scenario_id text primary key references public.scenarios(id) on delete cascade,
  correct_option text not null,
  feedback jsonb not null,
  red_flags jsonb not null
);
alter table public.scenario_keys enable row level security;  -- no policies: only service role reads

-- attempts, assessments, progress
create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  scenario_id text not null references public.scenarios(id),
  chosen_option text not null, correct boolean not null,
  time_ms int, created_at timestamptz not null default now()
);
alter table public.attempts enable row level security;
create policy "own attempts" on public.attempts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null check (type in ('pre','post')),
  form text not null check (form in ('A','B')),
  score int not null, completed_at timestamptz not null default now(),
  unique (user_id, type)
);
alter table public.assessments enable row level security;
create policy "own assessments read" on public.assessments for select using (auth.uid() = user_id);

create table public.module_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_id text not null references public.modules(id),
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  score int, completed_at timestamptz,
  primary key (user_id, module_id)
);
alter table public.module_progress enable row level security;
create policy "own progress" on public.module_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- certificates (public verification through a server route, not a public table read)
create table public.certificates (
  id text primary key,            -- public code
  user_id uuid not null references public.profiles(id) on delete cascade,
  issued_at timestamptz not null default now(), score int not null
);
alter table public.certificates enable row level security;
create policy "own certificates read" on public.certificates for select using (auth.uid() = user_id);

-- feedback, allowlist
create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  module_id text references public.modules(id),
  rating int check (rating between 1 and 5), comment text,
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
create policy "insert feedback" on public.feedback for insert with check (true);

create table public.official_domains (
  id uuid primary key default gen_random_uuid(),
  domain text unique not null, notes text, updated_by uuid references public.profiles(id)
);
alter table public.official_domains enable row level security;
create policy "read allowlist" on public.official_domains for select using (true);
```

Notes: add admin write policies (for example checking `role = 'admin'` through a security-definer function), add read policies for `modules`, `lessons` and `scenarios`, and test every policy with two different users before deploying.
