# Veyra

Self-paced anti-phishing training for students: short lessons with check-yourself
questions, scenario practice, pre/post assessments, a link inspector, XP/streaks and
a completion certificate. See `docs/PRD.md`, `docs/SCOPE_PLAN.md`, `docs/BUILD_PLAN.md`.

## Quickstart

```bash
cp .env.example .env.local  # fill in Supabase keys
npm install
npm run dev
```

Open http://localhost:3000.

## Supabase setup

No local Supabase needed. In your hosted project dashboard:

1. Open **SQL Editor → New query**.
2. Run `supabase/migrations/` in numeric order
   (`0001_profiles.sql` … `0005_profile_trigger.sql`).
   `0005` auto-creates a `profiles` row on every sign-up, so the app works
   even before users confirm their email.
3. Optional: run `supabase/seed.sql` to load modules, lessons and scenarios.
4. Verify under **Table Editor** (`profiles`, `modules`, `lessons`, `scenarios`,
   `attempts`, `assessments`, `module_progress`, …).

## How it works

- **Learn** (`/modules`): lessons render from `content/lessons.json` as text, bullet /
  numbered lists, highlight callouts and checkpoints (`==highlight==` marks key
  phrases). Modules unlock sequentially and completion requires answering every
  check-yourself question.
- **Practice** (`/practice`): scenario drills (currently being reworked).
- **Progress** (`/dashboard`): XP, streaks, module completion, certificate.
- **XP & streaks** (`lib/xp.ts`): XP is awarded for real work (correct practice
  answers, module completion — 5 XP revision bonus on repeats). Streaks count only
  days with earned XP, stored on-device in `localStorage`.
- **Auth**: email + password only. Level of study is not collected.

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run lint` - eslint
- `npm run type-check` - tsc --noEmit
- `npm run test` - vitest run
- `npm run format` - prettier write
- `npm run validate:content` - validate `content/*.json` against `content/schema.ts`
- `npm run build:seed` - regenerate `supabase/seed.sql` from `content/`
- `npm run eval:inspector` - inspector dataset report

## Structure

- `app/` - Next.js App Router (routes, lesson player, auth pages)
- `components/` - UI primitives (`ui/`), chrome (`chrome/`), lesson rich text (`learn/`)
- `content/` - seed JSON (`lessons.json`, `modules.json`, `scenarios.*.json`) + `schema.ts` (zod)
- `lib/inspector/` - framework-free link inspector
- `lib/supabase/` - client/server helpers
- `lib/scoring/` - assessment scoring helpers
- `lib/xp.ts` - on-device XP/streak store
- `supabase/migrations/` - SQL, run in order in the dashboard SQL editor
- `supabase/seed.sql` - generated content seed (do not hand-edit; rebuild via `build:seed`)
- `tests/e2e/` - Playwright flows
- `docs/` - PRD, plans, decisions
