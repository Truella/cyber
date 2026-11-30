# Hardening Checklist (F12)

- [x] RLS enabled on every user-linked table: profiles, lesson_progress, attempts, assessments, module_progress, certificates, feedback, official_domains (read-only), scenario_keys (no client policies).
- [x] Answer keys never sent to client: `scenarios` carries `options_public` only; scoring in `/api/attempts` and `/api/assessment` server-side.
- [x] Input limits: inspector 2048 chars + zod on all APIs; feedback comment 1000 chars.
- [x] Rate limits: inspector API 30/min/IP with 429 message. AI route (F14) disabled by default.
- [x] Security headers: nosniff, DENY framing, strict referrer (see `next.config.ts`).
- [x] No secrets in repo: `.env.example` only; `.env*` ignored except example.
- [ ] Before pilot: `supabase db reset` on staging, verify two-user RLS (read other profile denied), run `npm run test`, review Storage bucket `certificates` (if used) is private.
- [ ] Accessibility: 44px targets, verdict icon+text (not colour alone), keyboard-navigable buttons — re-check on 360px device.
- [ ] Performance: light pages, no heavy video; test on throttled mobile connection.
