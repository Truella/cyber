# Scope Plan: What We Build, What We Might, What Comes Later

Companion to `PRD.md` and `BUILD_PLAN.md`. This file fixes the focus so the build stays finishable.

---

## 1. Core Scope (what we are focusing on)

This is the **committed MVP**. It is enough to answer Objective 3, fill Chapter 4.6 and 4.7 with real evidence, and run a convincing demo.

| # | Feature | Why it is core | Build plan ref |
|---|---|---|---|
| 1 | **Link inspector** (library, page, API) | Targets the weakest result (31.7% domain accuracy); strongest demo | F1, F2 |
| 2 | **Accounts and consent** | Needed to track progress and scores | F3 |
| 3 | **Modules M1 to M7** with lessons | Delivers the training content mapped to findings | F4, F5 |
| 4 | **Scenario engine** (WhatsApp, email, SMS, call, URL) | Practice with instant feedback is the core teaching method | F6 |
| 5 | **Pre-test and post-test** (Forms A and B, server-side scoring) | Evidence of learning gain for the report | F7 |
| 6 | **Progress dashboard** | Keeps students going; shows results | F8 |
| 7 | **Deployment, hardening, testing evidence** | Required for the testing chapter | F12, F13 |

**Core definition of done**
- A student can register, take the pre-test, complete M1 to M7 with practice, take the post-test and see their progress.
- Anyone can check a link without signing up.
- All inspector core tests pass and the labelled URL set is reported.
- RLS is verified on every table; answer keys are not exposed to the client.
- Screenshots, a test table and (if possible) pilot data are collected for Chapter 4.7.

---

## 2. Should Have (build after core, in this order)

Decide using Survey 2 results and the time left.

| Order | Feature | Condition to build |
|---|---|---|
| 1 | **Completion certificate** and public verification page (F9) | Survey 2 Q7 shows reasonable interest, or the team wants it for the defence |
| 2 | **Admin tools** and aggregate statistics (F10) | Needed if content will be edited without redeploying, or LASU ICT will adopt it |
| 3 | **Module feedback** and **How-to-report page** (F11) | Cheap; good for usability evidence and for recommendation 5.4 |
| 4 | **Module M8 flow polish** (final check wording, result messages) | Part of post-test experience |

---

## 3. Nice-to-Haves (only if core and should-haves are done)

| Item | Value | Effort | Notes |
|---|---|---|---|
| **AI message explainer** (F14) | Explains why a pasted message is risky | M | Explain-only, inspector is ground truth; needs rate limits, cost cap and a labelled test set. Build only if Survey 2 Q6 supports it |
| **PWA** (installable, cached lessons) | Better on weak data | S to M | Useful if Survey 2 favours a mobile app. Test offline behaviour carefully |
| **"Tap the suspicious part" interactions** | More engaging email and URL practice | M | Extends the scenario engine |
| **Browser share target / paste helper** | Faster link check from other apps | S | Android share-to-app via PWA |
| **Simple badges and streak reminders** | Motivation | S | No public leaderboards |
| **Dark mode** | Comfort | S | Low priority |
| **Result export for the team** (CSV of anonymous aggregates) | Easier report tables | S | Aggregates only |
| **Nigerian Pidgin or Yoruba lesson text** | Reach | M | Only if Survey 2 or supervisor asks; needs a reviewer fluent in the language |

---

## 4. Future Add-ons (after the project; mention in Chapter 5 recommendations)

| Add-on | Description |
|---|---|
| **WhatsApp or Telegram bot** | Forward a suspicious message or link to the bot and get the inspector verdict plus explanation. Reuses `lib/inspector` and the explainer. Note that WhatsApp business messaging has per-message pricing beyond a free allowance, so check current rates; Telegram is free |
| **Screenshot analysis** | Upload a screenshot of a message; extract text and links; explain |
| **Reputation lookup signal** | Add a threat-intelligence API check as one extra signal (check current terms and quotas) |
| **Browser extension** | Hover-to-inspect links in the browser |
| **Adaptive learning paths** | Reorder modules by the student's weakest pre-test topics |
| **Spaced re-testing** | Short refreshers weeks later to measure retention |
| **Institutional integration** | LASU single sign-on, orientation-week promotion, ICT-managed allowlist and reporting channel |
| **Ethically controlled phishing simulations** | Larger-scale behavioural evaluation with proper approvals and safeguards |
| **Multi-university rollout** | Per-institution allowlists and branding |
| **Longitudinal and controlled evaluation** | Comparison group, follow-up at 1 and 3 months |

---

## 5. Explicitly Out of Scope for This Project

- Accredited or credit-bearing course status.
- Live phishing campaigns against students.
- Malware scanning or website safety guarantees.
- Collecting names, matric numbers, passwords or credentials.
- Storing raw pasted messages or URLs by default.
- Payments, ads or user-generated content.

---

## 6. Scope Control Rules

1. **Freeze the core list** (Section 1) now. Anything new goes to Section 3 or 4 unless the supervisor requires it.
2. **One feature at a time.** Do not start the next feature until acceptance criteria pass.
3. **Gate the optional work.** AI explainer and PWA start only after the core definition of done is met and the pilot plan is ready.
4. **Protect testing time.** Reserve the last part of the timeline for hardening, the pilot and collecting Chapter 4.7 evidence. Do not spend it on new features.
5. **Log every change** in `docs/decisions.md` with the survey finding or supervisor comment behind it.

### If time runs short, cut in this order
1. AI explainer
2. PWA and other nice-to-haves
3. Admin statistics (keep content editing by seed files)
4. Certificate (keep the post-test)
5. M5 and M6 depth (shorten, do not delete)

Never cut: the link inspector, the scenario engine, the pre/post tests, RLS checks, and testing evidence.

---

## 7. Decision Gates

| Gate | When | Decision |
|---|---|---|
| G1 | Before F3 | Confirm stack (Next.js, Supabase) and project name |
| G2 | After F2 | Demo the inspector to the supervisor; confirm official domain list with LASU ICT |
| G3 | After Survey 2 analysis | Confirm platform default, certificate, AI explainer, session length |
| G4 | After F8 | Core freeze check: is the core definition of done met? |
| G5 | Before pilot | Confirm ethics requirement for user testing with the supervisor |
