# Decisions Log

Log every scope, stack, and content decision with the survey finding or supervisor comment behind it. Required by BUILD_PLAN F0.

| Date | Decision | Reason / Evidence | Status |
|------|----------|-------------------|--------|
| 2026-11-30 | Stack: Next.js App Router + TypeScript + Tailwind + Supabase + Vitest + Playwright + tldts + zod | BUILD_PLAN suggested stack, F0 | decided |
| 2026-11-30 | Project name: PhishWise (working title) | PRD Section 14 open decision | superseded |
| 2026-11-30 | Product renamed PhishWise → Veyra (chrome, metadata, certificate copy); localStorage keys unchanged to preserve progress | Homepage brief direction | decided |
| 2026-11-30 | Inspector library framework-free in `lib/inspector` | PRD 10, BUILD_PLAN F1 acceptance: zero React/Next imports | decided |
| 2026-11-30 | UI direction: "Campus Shield" — Duolingo lesson rhythm + Coursera cards + HackerRank feedback, HugeIcons (`@hugeicons/react` + `@hugeicons/core-free-icons`), CSS-only motion, no mascot, no Motion/shadcn/Lottie deps (bundle weight on weak devices). Gamification green = progress only, never = link safety. | UI/UX redesign directive; verified icon APIs via npm (webfetch unavailable) | decided |
