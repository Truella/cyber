# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: LASU undergraduates (100–500 Level), usually on a phone with limited data. Need short sessions, instant feedback, relevant Nigerian-context examples, proof of completion.
- Secondary — Visitor: anyone with a suspicious link. Needs fast check, no sign-up, plain-language result.
- Secondary — Administrator: project team now, possibly LASU ICT later. Needs to edit content, see aggregate stats, manage official-domain list.

## Product Purpose

Free, mobile-first, self-paced anti-phishing training for LASU students.

- G1: Improve recognition of deceptive links, unsolicited offers, and pressure tactics.
- G2: Make practice quick (5–10 minute sessions) and locally relevant.
- G3: Provide an accurate, explainable, privacy-safe link inspector.
- G4: Produce measurable evidence (inspector correctness, usability score, pre/post learning gain, completion) for project defence.

Success = students reliably STOP (do not act under pressure), CHECK (link, sender, claim), VERIFY (through a channel they find themselves).

## Positioning

Deterministic, explainable link inspection + short realistic practice, not generic security awareness:

- Static inspector shows the true registered domain (PSL-based) and plain-language red flags. Never fetches the URL, never returns "safe".
- Interactive modules M1–M7 as WhatsApp/SMS/email/call/URL scenarios with immediate explanations, including legitimate messages (M7).
- Pre/post assessments with parallel Forms A/B for measurable learning gain.
- Non-credit completion certificate with public verification.

Not: accredited course, live phishing simulation, malware scanner / safety guarantee, or replacement for institutional email security.

## Operating Context

- Workflows: sign in → resume where left off → baseline check (pre) → M1–M7 micro-lessons → scenario practice → progress view → final check (post) → certificate; visitors paste a link with no sign-in.
- Environments: phones first, low-end Android browsers, weak mobile data; pages light, no heavy video; lessons cacheable.
- Stack in place: Next.js App Router + TypeScript + Tailwind, pure-TS inspector in `lib/inspector/`, Supabase (Auth/Postgres RLS/Storage), Vitest + Playwright, free-tier hosting.
- Rituals/materials: STOP–CHECK–VERIFY habit in every module; content stored as data (`content/` seed JSON, `scenarios` table).

## Capabilities and Constraints

Confirmed functionality:

- Accounts/profile: email/Google sign-up, consent screen recorded in `profiles.consent_at`, stores only `display_name`, `level`, `consent_at`; sign-out; account + linked data deletion.
- Baseline (pre): 5 scenario items, Form A/B random + stored, server-side scoring, 0–5 saved as `pre`, once only.
- Modules M1–M7: 5–10 min micro-lessons as data; render at 360px with no horizontal scroll; `not_started`/`in_progress`/`completed`; resumable.
- Practice engine: channels `whatsapp`, `email`, `sms`, `call`, `url`; after each answer show correct/incorrect + explanation + red flags; save `attempts`; include fraudulent and legitimate items.
- Link inspector: no sign-in; normalise → WHATWG parse → punycode/mixed-script check → PSL registered domain → allowlist compare → rules; verdicts `red_flags` / `unknown` / `no_red_flags` only; must pass core cases in `docs/PRD.md` §7.4.
- Progress: per-module completion, pre/post scores, simple badges; no public leaderboard.
- Final (post): opposite form to pre + mixed legitimate/fraudulent items; only after M1–M7; saved as `post`.
- Admin: aggregate completion, avg pre/post, most-missed scenarios; admin-only; content/domain edits without redeploy.
- Feedback: 1–5 rating + optional comment per module.
- "How to report" page (Could).

Explicitly undecided / optional (do not treat as committed):

- AI message explainer (explain-only, inspector is source of truth, no "safe", no storage by default, rate-limited + kill switch) — optional, pending Survey 2 + time.
- Certificate + 70% pass mark — Should, pending Survey 2 + team confirmation. If issued: server-side PDF, unique ID, verification shows name/date/valid-only, text states non-credit, not LASU-accredited unless endorsed.
- WhatsApp/Telegram bot wrapping inspector/explainer — Won't this release (Phase 2).
- Official LASU domain list — placeholder `lasu.edu.ng`; confirm with LASU ICT; editable by admin.
- Lesson format mix, PWA caching — Could.

Technical constraints: input validation + rate limits; RLS on all user tables; assessment answers never sent to client pre-submission; verification minimal disclosure; no URL fetching; secrets in env; pilot data via anonymous codes; inspector + course work if AI down; scenarios as data; each inspector rule a small tested function; free-tier limits.

## Brand Commitments

- Name: Veyra.
- Voice: plain language, Nigerian context (WhatsApp lures, bank-impersonation calls, grant/airtime/delivery scenarios); explain, never decide/reassure.
- Binding habits/copy: STOP–CHECK–VERIFY; inspector never says "safe"; certificate states non-credit.
- Assets: existing implementation in `app/`, `components/`, `content/`, `public/` is incumbent visual authority for refinements.

## Evidence on Hand

- `docs/PRD.md` v0.2 (ready for build), `docs/SCOPE_PLAN.md`, `docs/BUILD_PLAN.md`, `content/` seed JSON, `lib/inspector/`, `supabase/migrations/`.
- Phase 1 survey (n=101): 77.2% heard of phishing, 34.7% understood it, 31.7% identified real domain in `https://lasu.edu.ng.account-check.com/login`, 31.7% chose to verify ₦50,000 grant message; WhatsApp lures 72.3%, bank-impersonation calls 56.4%; mean baseline 2.52/5.
- Reference baseline: 31.7% domain accuracy, mean 2.52/5.
- Absences future work must not fabricate: testimonials, customers, benchmarks, pricing/licensing, deployment claims, confirmed LASU ICT contacts/domains, Survey 2 results.

## Product Principles

1. Explain, never reassure — no "safe", no guarantees, always a verify step.
2. Short, local, actionable — 5–10 minutes, Nigerian examples, instant why.
3. Privacy-safe by construction — minimum data, no URL/message storage by default, consent + deletion.
4. Evidence over claims — server-side scoring, labelled test sets, pre/post comparison.
5. Low-friction access — mobile-first, light pages, inspector works without sign-in.

## Accessibility & Inclusion

Mobile-first low-end Android; good contrast, large tap targets, alt text, no meaning by colour alone; lessons usable on weak data; obligations under Nigeria Data Protection Act 2023 to be checked.
