# PhishWise

Self-paced anti-phishing training for LASU students. See `docs/PRD.md`, `docs/SCOPE_PLAN.md`, `docs/BUILD_PLAN.md`.

## Quickstart

```bash
cp .env.example .env.local  # fill in Supabase keys
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run lint` - eslint
- `npm run type-check` - tsc --noEmit
- `npm run test` - vitest run
- `npm run format` - prettier write

## Structure

- `app/` - Next.js App Router
- `lib/inspector/` - framework-free link inspector (F1)
- `lib/supabase/` - client/server helpers
- `lib/scoring/` - assessment scoring helpers
- `content/` - seed JSON
- `supabase/migrations/` - SQL
- `tests/e2e/` - Playwright flows
- `docs/` - PRD, plans, decisions

## F0 Done when

Blank page deploys from `main`, CI green, teammate can clone and run from this README.
