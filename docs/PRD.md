# PRD: PhishWise (working title)

**Self-paced anti-phishing training system for LASU students**
Version 0.2 | Status: ready for build | Owner: project team

> Source documents: `01_Application_Spec_Draft.md` (full spec) and Chapter 4 of the report (needs-assessment findings). This PRD turns them into buildable requirements with acceptance criteria. Items tagged **[SURVEY 2]** have a default and may change once the preferences survey is analysed.

---

## 1. Overview

### 1.1 Problem
LASU students are widely exposed to phishing (WhatsApp lures 72.3%, bank-impersonation calls 56.4%) but cannot reliably recognise it. In the Phase 1 survey (n = 101), 77.2% had heard of phishing, yet only 34.7% said they understood it, only 31.7% identified the real domain in `https://lasu.edu.ng.account-check.com/login`, and only 31.7% chose to verify a fake N50,000 grant message. Students have no accessible, practice-based way to build these skills.

### 1.2 Solution
A free, mobile-first web app with:
1. A **link inspector** that shows the true registered domain and explains red flags in plain language.
2. **Short interactive modules** with realistic local scenarios (WhatsApp, SMS, email, calls, links) and instant feedback.
3. **Pre/post assessments** to show learning gain.
4. A **completion certificate** (non-credit). **[SURVEY 2]**
5. An optional **AI message explainer** that explains, never decides. **[SURVEY 2]**

### 1.3 Goals
- G1: Improve recognition of deceptive links, unsolicited offers and pressure tactics.
- G2: Make practice quick (sessions of 5 to 10 minutes) and local.
- G3: Provide an accurate, explainable, privacy-safe link inspector.
- G4: Produce measurable evidence (test results, usability score, pre/post scores) for the project defence.

### 1.4 Non-goals
- Not an accredited or credit-bearing course.
- Not a live phishing simulation against real students.
- Not a malware scanner or a guarantee that a link is safe.
- Not a replacement for institutional email security.

---

## 2. Users

| User | Description | Key needs |
|---|---|---|
| Student | LASU undergraduate, 100 to 500 Level, usually on a phone with limited data | Short sessions, instant feedback, relevant examples, proof of completion |
| Visitor | Anyone with a suspicious link | Fast check, no sign-up, plain-language result |
| Administrator | Team member now, possibly LASU ICT later | Edit content, see aggregate stats, manage the official-domain list |

---

## 3. User Stories

**Student**
- S1: As a student, I want to sign in and see where I left off, so I can continue in short sessions.
- S2: As a student, I want to take a baseline check, so I know my starting level.
- S3: As a student, I want to practise realistic WhatsApp and email scenarios and get immediate explanations, so I learn why something is fake or genuine.
- S4: As a student, I want to paste a link and see its real domain, so I stop trusting look-alikes.
- S5: As a student, I want to see my progress, so I stay motivated.
- S6: As a student, I want a final check and a certificate, so I have proof I completed it. **[SURVEY 2]**

**Visitor**
- V1: As a visitor, I want to check a link without signing up.

**Administrator**
- A1: As an admin, I want to add or edit scenarios and lessons without redeploying.
- A2: As an admin, I want to see aggregate completion and score statistics.
- A3: As an admin, I want to manage the list of official LASU domains.

---

## 4. Functional Requirements

Priority: **M** Must, **S** Should, **C** Could, **W** Won't (this release).

### FR-01 Accounts and profile (M)
Sign up and sign in with email or Google. Collect only display name and level of study.
**Acceptance:**
- A new user can register, verify (if enabled), sign in and sign out.
- Profile stores only `display_name`, `level`, `consent_at`.
- A consent screen is shown and recorded before the account is created.
- A user can delete their account and all linked data.

### FR-02 Baseline assessment (pre-test) (M)
Five scenario items, Form A or B assigned at random, parallel in difficulty to survey Items 11 to 15.
**Acceptance:**
- Form assignment is random and stored.
- Scoring is done server-side (correct answers are never sent to the client before submission).
- Score 0 to 5 is saved to `assessments` with type `pre`.
- A user can take the pre-test only once.

### FR-03 Learning modules (M)
Modules M1 to M7 as micro-lessons (5 to 10 minutes), with content stored as data.
**Acceptance:**
- Lessons render on a 360 px wide screen without horizontal scroll.
- Progress is saved per module (`not_started`, `in_progress`, `completed`).
- A user can resume the last lesson.

### FR-04 Scenario practice engine (M)
Renders scenarios as WhatsApp-style chat, SMS, email, call script or URL screen. The student chooses an action or taps suspicious elements.
**Acceptance:**
- Supported channels: `whatsapp`, `email`, `sms`, `call`, `url`.
- After each answer, the student sees whether it was right, the explanation, and the red flags.
- Each attempt is saved (`attempts`).
- Practice scenarios include both fraudulent and legitimate messages (M7).

### FR-05 Link inspector (M)
Paste a URL, get a verdict, the registered domain highlighted, and reasons. See Section 7.
**Acceptance:**
- Works without sign-in.
- Never fetches or visits the URL.
- Returns one of: `red_flags`, `unknown`, `no_red_flags`. Never returns "safe".
- Passes all core test cases in Section 7.4.

### FR-06 Message explainer (AI) (S) **[SURVEY 2]**
Paste a message, get a structured explanation. See Section 8.
**Acceptance:**
- Runs link inspector on every URL in the message first and includes the results.
- Cannot output a "safe" verdict.
- Pasted text is not stored by default.
- Rate-limited per user and globally, with a cost kill switch.

### FR-07 Progress tracking (M)
Per-module completion, scores, simple badges. No public leaderboard.
**Acceptance:** progress screen shows completed modules, pre-score and (when available) post-score.

### FR-08 Final assessment (post-test) (M)
Opposite form to the pre-test, plus a mixed set of legitimate and fraudulent items.
**Acceptance:** only available after M1 to M7 are complete; score saved as type `post`.

### FR-09 Completion certificate (S) **[SURVEY 2]**
PDF with a unique ID and a public verification page.
**Acceptance:**
- Issued when all modules are complete and the post-test meets the pass mark (default 70%, team to confirm).
- Text states: certificate of completion, non-credit, not accredited by LASU (unless LASU formally endorses it).
- The verification page shows only name, date and valid or invalid.

### FR-10 Admin dashboard (S)
Aggregate completion, average pre/post scores, most-missed scenarios.
**Acceptance:** admin-only access; no individual-level data beyond what is needed.

### FR-11 Content management (S)
Edit scenarios, lessons and the official-domain list.
**Acceptance:** admin can create, edit and unpublish a scenario; changes appear without redeploying.

### FR-12 "How to report" page (C)
Steps for reporting a suspicious message, plus official LASU ICT contact once confirmed.

### FR-13 WhatsApp or Telegram bot (W for this release) **[SURVEY 2]**
Wraps the inspector and explainer. Phase 2 only. See `SCOPE_PLAN.md`.

### FR-14 Module feedback (S)
1 to 5 rating and an optional comment after each module.

---

## 5. Non-Functional Requirements

| Area | Requirement |
|---|---|
| Mobile first | Designed for phones first; works on low-end Android browsers |
| Performance | Fast on weak mobile data; keep pages light, avoid heavy video; lessons cacheable (PWA is a Could) |
| Accessibility | Good contrast, large tap targets, alt text, no meaning conveyed by colour alone |
| Security | Input validation, rate limiting, row-level security on all user tables, no URL fetching, secrets in env vars |
| Privacy | Minimum data; no storage of pasted URLs or messages by default; consent screen; account deletion; check obligations under the Nigeria Data Protection Act 2023 |
| Reliability | If the AI explainer is down, the inspector and course still work |
| Maintainability | Scenarios as data; each inspector rule is a small, tested function |
| Cost | Runs on free tiers for the prototype; every paid component is rate-limited and switchable off |

---

## 6. Content

| Module | Title | Time | Evidence |
|---|---|---|---|
| M0 | Baseline check | 5 min | Mean 2.52/5 baseline |
| M1 | What phishing and social engineering really are | 8 min | 34.7% understanding |
| M2 | Read the link, not the logo | 10 min | 31.7% domain accuracy |
| M3 | Too good to be true: grants, airtime, giveaways | 10 min | 31.7% verified the grant |
| M4 | Pressure tactics | 8 min | Trust, authority, urgency, fear cues |
| M5 | Calls, OTPs and impersonation | 5 min | 75.2% already correct |
| M6 | Lock down your accounts | 8 min | Password manager 23.8%, login review 30.7% |
| M7 | Real or fake? Mixed practice | 10 min | 16.8% called a genuine email fraudulent |
| M8 | Final check and certificate | 8 min | Post-test |

Core habit in every module: **STOP** (do not act under pressure), **CHECK** (the link, the sender, the claim), **VERIFY** (through a channel you find yourself).

**Scenario schema** (stored in the database as JSON):
```json
{
  "id": "S-M3-004",
  "module": "M3",
  "channel": "whatsapp",
  "difficulty": 2,
  "is_phishing": true,
  "form": "practice",
  "content": { "sender": "Unknown number", "messages": ["..."] },
  "question": "What would you do first?",
  "options": [
    { "id": "a", "text": "...", "correct": false, "feedback": "..." }
  ],
  "red_flags": ["unsolicited reward", "asks you to forward", "unofficial domain"]
}
```
Forms: `A`, `B` (assessments, parallel difficulty) and `practice`. Write in Nigerian context and include genuine messages as well as fraudulent ones.

---

## 7. Link Inspector

### 7.1 Principles
Deterministic, explainable, static. Never makes a network request to the submitted URL.

### 7.2 Processing
1. Normalise: trim, add scheme if missing, parse with the WHATWG `URL` parser.
2. Extract hostname (handle userinfo, port, trailing dot, case).
3. Decode punycode; flag mixed-script look-alikes.
4. Compute registered domain with the Public Suffix List.
5. Compare with the official-domain allowlist.
6. Run rule checks.
7. Return verdict, registered domain, flags with severity, and plain-language explanation.

### 7.3 Rules

| Rule | Example | Severity |
|---|---|---|
| Official name used as subdomain of another domain | `lasu.edu.ng.account-check.com` | High |
| Userinfo trick | `https://lasu.edu.ng@evil.com` | High |
| Look-alike or typosquat of an allowlisted domain | `lasu-portal.com`, `1asu.edu.ng` | High |
| Mixed-script or punycode homograph | Cyrillic "a" in `lasu` | High |
| IP address host | `http://197.x.x.x/login` | High |
| URL shortener | `bit.ly/...` | Medium (Unknown) |
| Credential or urgency keywords in path | `/account-verify/login` | Low to Medium |
| Excessive subdomain depth | `a.b.c.d.example.com` | Low |
| No HTTPS | `http://...` | Low (HTTPS alone proves nothing) |
| Registered domain on allowlist | `https://lasu.edu.ng/...` | Positive signal |

**Verdict logic:** any High rule: `red_flags`. Else opaque destination (shortener) or unparsable: `unknown`. Else: `no_red_flags` with any Low or Medium notes and the reminder "still confirm through the official site if you were not expecting this message".

### 7.4 Core test cases (must all pass)

| Input | Registered domain | Verdict |
|---|---|---|
| `https://lasu.edu.ng.account-check.com/login` | `account-check.com` | red_flags |
| `https://lasu.edu.ng/` | `lasu.edu.ng` | no_red_flags |
| `https://lasu.edu.ng@evil.com` | `evil.com` | red_flags |
| `https://lasu-portal.com` | `lasu-portal.com` | red_flags |
| Cyrillic look-alike of `lasu.edu.ng` | punycode form | red_flags |
| `http://bit.ly/abc123` | `bit.ly` | unknown |
| `http://197.0.0.1/login` | none | red_flags |
| `lasu.edu.ng` (no scheme) | `lasu.edu.ng` | no_red_flags |

Also build a labelled set of at least 50 URLs (constructed phishing patterns and genuine ones) and report agreement. State that the phishing URLs are constructed examples.

---

## 8. AI Message Explainer **[SURVEY 2]**

- **Role:** explain, never decide. The inspector result is the source of truth for links.
- **Flow:** client-side warning and masking of OTP/PIN/account-number patterns, then extract URLs and run the inspector, then send message plus inspector results to the LLM, then return structured JSON: `red_flags[]`, `why[]`, `next_step`, `verify_reminder`.
- **Guardrails:** pasted text is untrusted data (prompt-injection handling); the model cannot override the inspector or say "safe"; never opens links; no storage by default; per-user and global rate limits; daily cost cap with kill switch; provider behind an adapter.
- **Evaluation:** 30 to 50 labelled Nigerian-context messages; report agreement and the rate of dangerous errors (phishing presented as reassuring).

---

## 9. Data Model

| Table | Fields |
|---|---|
| `profiles` | id (= auth user id), display_name, level, role (`student` or `admin`), created_at, consent_at |
| `modules` | id, title, order, est_minutes, published |
| `lessons` | id, module_id, order, content |
| `scenarios` | id, module_id, channel, is_phishing, content, options, red_flags, form, published |
| `attempts` | id, user_id, scenario_id, chosen_option, correct, time_ms, created_at |
| `assessments` | id, user_id, type (`pre`/`post`), form, score, completed_at |
| `module_progress` | user_id, module_id, status, score, completed_at |
| `certificates` | id (public code), user_id, issued_at, score |
| `feedback` | id, user_id (nullable), module_id, rating, comment, created_at |
| `official_domains` | id, domain, notes, updated_by |

No tables for raw pasted URLs or messages unless an explicit, consented evaluation log is added.

---

## 10. Architecture (suggested stack)

- **Frontend and server:** Next.js (App Router), TypeScript, Tailwind CSS.
- **Inspector:** pure TypeScript module in `/lib/inspector`, using the WHATWG `URL` parser and a Public Suffix List library (for example `tldts`). Framework-free so it can be reused by a bot later.
- **Backend services:** Supabase (Auth, PostgreSQL with row-level security, Storage).
- **Certificate:** server-side PDF generation, stored in Storage, with a public verification route.
- **AI (optional):** LLM provider behind an adapter, called only from a server route.
- **Testing:** Vitest for unit tests, Playwright for a few end-to-end flows.
- **Hosting:** free tiers for the prototype (check current limits).
- **Repo:** GitHub with CI (lint, type-check, tests) on every pull request.

---

## 11. Privacy and Security

- Consent screen recorded in `profiles.consent_at`.
- Row-level security on every user-linked table: users read and write only their own rows.
- Correct answers for assessments are never exposed to the client; scoring runs on the server.
- Public verification returns name, date and valid or invalid only.
- No URL fetching. Input length limits. Rate limits on inspector and explainer.
- No secrets in the repo; use environment variables.
- Pilot data is exported with anonymous participant codes.

---

## 12. Success Metrics

| Metric | How measured |
|---|---|
| Link inspector correctness | All core cases pass; agreement on the 50+ URL set |
| Usability | System Usability Scale with 10 to 20 students |
| Learning signal | Paired pre/post comparison (indicative only, no control group) |
| Completion | Share of registered users who finish M1 to M7 |
| Assistant safety (if built) | Dangerous-error rate on the labelled message set |

Reference baseline from Phase 1: 31.7% domain accuracy, mean 2.52/5.

---

## 13. Dependencies and Risks

| Risk | Mitigation |
|---|---|
| Scope too large for the timeline | Freeze the MVP; AI explainer and bot are optional |
| Low completion | Short sessions, instant feedback, progress bar, certificate |
| False reassurance from the inspector | Never say "safe"; include "unknown"; test on a labelled set |
| LLM errors or manipulation | Inspector is the source of truth; structured output; injection handling; test set |
| Unknown official LASU domains | Confirm with LASU ICT; allowlist editable by admin |
| Pre/post items memorised | Parallel Forms A and B, randomised |
| Free-tier limits | Rate limits; keep assets small; monitor usage |

**External dependencies:** official LASU domain list (LASU ICT), pilot participants, supervisor confirmation of ethics requirements for user testing.

---

## 14. Open Decisions

| Decision | Default | Resolved by |
|---|---|---|
| Platform (web vs WhatsApp) | Web app | Survey 2 Q3 |
| Lesson format mix | Scenarios plus quizzes plus short text | Survey 2 Q4 |
| Session length | 5 to 10 minutes | Survey 2 Q5 |
| AI explainer | Include, explain-only | Survey 2 Q6 and remaining time |
| Certificate and pass mark | Include, 70% | Survey 2 Q7 and team |
| Official LASU domain list | `lasu.edu.ng` placeholder | LASU ICT |
| Project name | PhishWise (working) | Team |
