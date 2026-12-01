# Veyra — Implementation Notes (for Chapter 4)

> Source of truth for the project report's implementation chapter. Everything below
> describes the system as built in this repository. File paths are relative to the
> repo root.

## 1. What was built

Veyra is a free, mobile-first, self-paced anti-phishing training web application for
LASU students. It implements the requirements in `docs/PRD.md`:

- **Link inspector** — paste a URL, see the true registered domain and plain-language
  red flags (deterministic static analysis; never fetches the URL, never says "safe").
- **Learning modules (M1–M7)** — short micro-lessons with check-yourself quizzes.
- **Scenario practice** — realistic WhatsApp/SMS/email/call/URL drills (front end
  scaffolded; drill engine being reworked at the time of writing).
- **Pre/post assessments** — parallel Forms A/B for measurable learning gain.
- **Completion certificate** — PDF with unique ID plus a public verification page.
- **Progress tracking** — per-module completion, XP, day-streaks, dashboard.
- **Admin surface** — aggregate stats and content/allowlist management routes.

## 2. Course content: from findings to lessons

The modules were not invented for the app — each one traces back to the Phase 1
needs assessment (n = 101, reported in Chapters 1–3) through the chain below.
Every link in the chain is a committed file in this repository.

### 2.1 Needs-assessment findings (the "why" behind each module)

The survey showed an awareness-to-recognition gap: 77.2% of respondents had heard
of phishing, but only 34.7% said they understood what it is and how it works. The
scenario items were worse: only 31.7% identified the registered domain in
`https://lasu.edu.ng.account-check.com/login`, and only 31.7% chose to verify a
fake ₦50,000 grant message. Exposure was concentrated in WhatsApp reward lures and
bank-impersonation calls (56.4%), with weak password-manager uptake (23.8%) and
login review (30.7%), and 16.8% misjudging a genuine email as fraudulent
(over-suspicion is also a failure mode the course corrects).

### 2.2 Curriculum specification (`docs/curriculum.md`)

The findings were mapped onto a three-level progression grounded in Protection
Motivation Theory (threat appraisal → coping appraisal → self-efficacy):

- **Level 01 — Foundation** (M1, plus M0 baseline): what attackers do and why
  people fall for it → answers the 34.7% understanding gap.
- **Level 02 — Recognition** (M2–M5): links, grant lures, pressure cues, OTP calls →
  answers the 31.7% domain-accuracy and grant-verification gaps and the
  WhatsApp/bank-call exposure.
- **Level 03 — Protection** (M6–M8): lock down accounts, judge mixed real/fake
  input, final check → answers the password-hygiene figures and the 16.8%
  over-suspicion finding.

Each module row records the exact finding it addresses, its level and a 5–10 minute
time budget. Nigerian-campus examples (grant messages, bursary lures, bank calls)
are used as *relevant examples, not the boundary*: the stated content principle is
"teach transferable phishing and social-engineering skills."

### 2.3 Course content pack v1.0 (`docs/anti_phishing_course_pack_M1-M8.md`)

A 500-line application-ready pack (30 Nov 2026) holding the actual instructional
writing: per-module learning objectives, learner-facing lesson sequences, applied
scenarios, checkpoint items, scenario patterns (SC-05 etc.) and the source
register. Its discipline labels are explicit — REPORT REQUIREMENT (follows the
report's scope/findings), EXTERNAL GUIDANCE (security facts tied to a named
source), INSTRUCTIONAL DESIGN (teaching sequences created for this app) — and the
pack states plainly that it is original instructional writing informed by the
report and public sources, not copied courseware. The STOP–CHECK–VERIFY routine
is defined here as the course-wide behavioural cue.

### 2.4 Source grounding (no unsourced security claims)

Every lesson carries a `sources[]` array (key, name, review date); the zod schema
*requires* it, so content validation fails for any lesson without sources. The
register (`docs/sources.md`) pins seven sources — Google phishing guidance (S1),
Cisco Networking Academy (S2), NIST NICE catalogue (S3), the project report
itself (S4), FTC phishing guidance (S5), Google 2-Step Verification (S6), CISA tip
sheet (S7) — with per-source verification status and a per-lesson mapping table.
Maintenance rule: re-review on any lesson change or every 6 months.

### 2.5 From pack to app data (`content/lessons.json`)

Lesson bodies for M1–M7 were rewritten from pack v1.0 into JSON blocks; pack
checkpoint items became interactive `checkpoint` blocks in the player, and pack
scenario patterns SC-05/SC-06 were added as S-M3-009/S-M7-005 (SC-07/SC-08 remain
lesson moments). During this implementation the block model was extended with
`list`, `key` and `==highlight==` types (§6.2) and nine dense bodies restructured
accordingly, plus 25 new Check Yourself questions (every lesson now ends with 2–3).
Nothing in that pass changed the pack's wording or claims — only presentation.

## 3. System architecture

- **Framework:** Next.js 16 (App Router), TypeScript, Tailwind CSS 4, React 19.
- **Backend-as-a-service:** Supabase (PostgreSQL + Auth + Storage). All user tables
  are protected with row-level security; users can only read/write their own rows.
- **Content as data:** lessons, modules and scenarios live in `content/*.json` and are
  validated with zod (`content/schema.ts`, `npm run validate:content`). The same JSON
  is seeded into the database via the generated `supabase/seed.sql`
  (`npm run build:seed`; do not hand-edit the seed file).
- **Rendering split:** public/learning pages are static or server-rendered; progress,
  XP and streak state sync between the server (Supabase, when signed in) and the
  device (`localStorage`, so unsigned and offline use keeps working).
- **Routes** (`app/`): `/` (landing), `/modules`, `/modules/[id]` (lesson player),
  `/practice`, `/practice/[id]`, `/inspect`, `/assessment`, `/dashboard`,
  `/certificate`, `/verify/[code]`, `/report`, `/feedback`, `/admin`,
  `/sign-in`, `/sign-up`. API routes under `app/api/` (`progress`, `attempts`,
  `assessment`, `lesson-position`, `inspect-link`, `explain-message`, `certificate`,
  `feedback`, `account`, `admin`).

## 4. Technology stack

| Layer | Choice |
|---|---|
| Web framework | Next.js 16 App Router + TypeScript |
| Styling | Tailwind CSS 4, custom design tokens in `app/globals.css` |
| Auth & database | Supabase Auth (email/password), PostgreSQL with RLS |
| Content | JSON + zod validation (`content/schema.ts`) |
| Link analysis | Pure-TS inspector (`lib/inspector`), WHATWG URL + Public Suffix List via `tldts` |
| Animation | Framer Motion (hero slideshow, celebrations); honours `prefers-reduced-motion` |
| Testing | Vitest (21 unit tests), Playwright (end-to-end flows), `validate:content`, `tsc`, ESLint |

## 5. Database design

Tables (see `supabase/migrations/`): `profiles`, `modules`, `lessons`, `scenarios`,
`attempts`, `assessments`, `module_progress`, `lesson_progress`, `certificates`,
`feedback`, `official_domains`, `scenario_keys`, plus `supabase/seed.sql` content.

- `profiles(id, display_name, role, consent_at)` — `id` is the auth user id (cascade
  delete); `level` was deliberately dropped (see §6).
- Migrations run in numeric order in the hosted dashboard's SQL editor
  (`0001_profiles` … `0005_profile_trigger`); no local Supabase required.
- `0005_profile_trigger` creates an `on_auth_user_created` trigger that auto-inserts
  the profile row (security definer), so sign-up succeeds even before email
  confirmation, when the client has no session. The dashboard additionally backfills
  missing profiles with an insert-only upsert.

## 6. Key features and how they work

### 6.1 Authentication
Email + password only (Google OAuth was evaluated and removed). Registration records
`display_name` and `consent_at`; users can delete their account and all linked data
from the dashboard. Branding uses the project logo set in `public/logos/`
(header mark, favicons, app icon).

### 6.2 Lesson renderer (deterministic rich text)
`content/lessons.json` blocks are typed (`text | list | key | checkpoint`) and the
renderer (`components/learn/RichText.tsx`, used by `app/modules/[id]/player.tsx`)
maps each type to fixed markup — no AI involved:

- `text` — first sentence styled as a lede, the rest as spaced paragraphs.
- `list` — real `<ul>` (bullets) or `<ol>` (numbered step discs).
- `key` — amber takeaway box for rules that must not be missed.
- `==…==` inline marks inside any copy render as `<mark>` (plain string splitting,
  never `innerHTML`, so author input cannot inject markup).
- `checkpoint` — multiple-choice Check Yourself question with instant feedback.

Nine of the densest legacy bodies were restructured into these blocks (e.g. pressure
cues → bullet list, STOP/CHECK/VERIFY → numbered routine, the OTP non-disclosure
rule → key box) without changing any wording.

### 6.3 Quizzes and gated completion
Every lesson ends with 2–3 Check Yourself questions (25 authored across M1–M7,
grounded in lesson copy; options referenceable as A/B/C). A module can only be
marked complete after **all** its checkpoints are answered: answers persist per
lesson in `localStorage` (`phishwise:quiz:<lessonId>`), the completion card shows
"Check-yourself: X of Y answered", and the button stays disabled until X = Y.
First completion awards 20 XP; repeats award a 5 XP revision bonus (checked against
device record and `GET /api/progress`, so it also holds across devices).

### 6.4 Sequential module unlocking
Modules open in order: a module stays locked until the previous one is `completed`
(device record first, then the account record for cross-device). Locked modules
remain expandable so learners can preview the syllabus, but lessons and the player
entry point stay locked behind a "Locked for now" card naming the module to finish.

### 6.5 XP and streaks (`lib/xp.ts`)
On-device store (also the subject of the header pills). XP is awarded only for real
work (correct practice answers +10, module completion +20/+5). Streaks count only
days on which XP was earned — merely opening the app never extends a streak.

### 6.6 Link inspector (`lib/inspector/`)
Pipeline: normalise → WHATWG parse → punycode/homograph check → registered domain
via the Public Suffix List → allowlist compare → rule checks. Verdicts are strictly
`red_flags` / `unknown` / `no_red_flags`; core cases from PRD §7.4 plus a 50+ URL
agreement set live in `lib/inspector/__tests__/`.

## 7. Deliberate scope decisions (with reasons)

- **No Google sign-in** — keeps auth to one code path and avoids third-party
  dependency for a student pilot.
- **No level-of-study field** — `profiles.level` is nullable and unused by every
  feature (only ever displayed); removed from sign-up and dashboard to shorten the
  form. The column remains for possible future research use.
- **No pre/post scores or link-checker entry on the Progress screen** — the screen
  now centres on Completed/To-go, module badges, Continue and certificate; the
  assessment and inspector routes still function underneath.
- **Inspect hidden from navigation** (header, bottom tabs, hero, dashboard) for now
  while drills are reworked; the `/inspect` route and API remain intact.
- **Email confirmation stays on**, so the trigger ( §4) rather than the client owns
  profile creation.

## 8. Testing and quality gates

- `npm run type-check` (strict `tsc`), `npm run lint` (ESLint), `npm run test`
  (Vitest — inspector rules, dataset agreement, content tests; 21 passing).
- `npm run validate:content` — every lesson/scenario re-validated against the zod
  schema on demand (block counts, option counts, exactly-one-correct-answer,
  A/B parity, forbidden "safe" claims).
- Playwright specs in `tests/e2e/` cover the inspector and core flows.
- UI changes verified by rendering at shipping sizes (390 px mobile, 1440 px desktop)
  before merge.

## 9. Limitations and future work

- Practice drill engine is scaffolded ("Coming soon") pending scenario-engine work.
- AI message explainer (PRD §8) is designed (adapter + guardrails: inspector is
  source of truth, never outputs "safe") but not enabled; it stays behind
  `app/api/explain-message`.
- Completion gating is enforced client-side; server-side enforcement on
  `module_progress` writes is a natural hardening step.
- Admin content management currently requires direct database/dashboard access.
