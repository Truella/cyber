# Curriculum Specification v1 (anti-phishing track)

Status: product direction agreed 2026-11-30. Scope: anti-phishing only (broader
cybersecurity tracks are Chapter 5 future work). Survey 2 results pending — all
design choices below are product recommendations, not confirmed preferences.

## Positioning

Independent anti-phishing learning product. Initial audience: LASU students;
Nigerian context informs the examples. Brand chrome stays neutral; LASU appears
only inside simulated lure content (never as endorsement — see the simulation
disclaimers on Practice and Assessment). Genuine-side examples use neutral
school wording so nothing reads as a real LASU communication.

## Level map (maps to PMT: threat appraisal → coping appraisal → self-efficacy)

| Level | Goal | Modules |
|---|---|---|
| 01 Foundation — understand the threat | Threat appraisal: what attackers do, why people fall for it | M1, M0 (baseline) |
| 02 Recognition — identify the attack | Recognise deceptive messages, links, tactics | M2, M3, M4, M5 |
| 03 Protection — respond and secure | Coping + self-efficacy: verify, report, lock down accounts | M6, M7, M8 (final check) |

## Modules (retain current M0–M8 ids; content only)

| Module | Title | Finding addressed | Level | Est |
|---|---|---|---|---|
| M0 | Baseline check (pre-test, Form A/B) | Mean 2.52/5 baseline | — | 5 min |
| M1 | What phishing and social engineering really are | 34.7% understanding | 01 | 8 min |
| M2 | Read the link, not the logo | 31.7% domain accuracy | 02 | 10 min |
| M3 | Too good to be true: grants, airtime, giveaways | 31.7% verified the grant | 02 | 10 min |
| M4 | Pressure tactics | Trust/authority/urgency/fear cues | 02 | 8 min |
| M5 | Calls, OTPs and impersonation | 56.4% bank-call exposure | 02 | 5 min |
| M6 | Lock down your accounts | Password mgr 23.8%, login review 30.7% | 03 | 8 min |
| M7 | Real or fake? Mixed practice | 16.8% misjudged a genuine email | 03 | 10 min |
| M8 | Final check and certificate | Post-test | 03 | 8 min |

Per-module content target: 2–3 micro-lessons (current M1–M3 seeded; M4–M7 lessons
are backlog — practice scenarios already exist for all modules) + max 3 curated
drills per module (drill set under rework — see below), mixed genuine +
fraudulent everywhere (done:
32 phishing / 12 genuine).

## Lesson format (5–10 min; one concept per lesson)

Hook (real message) → concept in short blocks → annotated example → interactive
checkpoint (apply, not recall) → explanation with red flags → mini-scenario.
Interaction variety per topic, consistent structure. Current player supports
sequential blocks + resume; block-level types (checkpoint, link-explore) are a
schema extension (see below), not a rewrite.

## Source grounding (agent adapts, never originates security facts)

| Area | Reference |
|---|---|
| Fundamentals, sequencing | Cisco Networking Academy Intro to Cybersecurity |
| Phishing indicators, links, passwords, MFA, reporting, response | CISA phishing guidance |
| Learning outcomes, extra materials | NIST NICE free/low-cost catalogue |
| Recognition-exercise design | Google Jigsaw Phishing Quiz |
| URL/auth technical depth | OWASP web-security materials |

Rule: every lesson records `sources[]` (name + review date). No lesson text
asserts a security fact without a source entry. (Schema extension below.)
Implemented: `sources[]` is required by `LessonSchema`, stored in
`lessons.sources` (migration 0004), and registered in `docs/sources.md` with
per-source verification status. Lesson bodies for M1–M7 rewritten from course
pack v1.0 (`docs/anti_phishing_course_pack_M1-M8.md`); pack checkpoint items
render as interactive `checkpoint` blocks in the lesson player. Pack scenario
patterns SC-05/SC-06 added as S-M3-009/S-M7-005; SC-07/SC-08 remain lesson
moments (covered by M6/M4 drills).

## Interaction catalog

Built: channel renderers (WhatsApp/SMS/email/call/URL), choose-response with
immediate feedback + red flags, embedded static inspector, pre/post Forms A/B
(server-scored), XP + streak, confetti, badges. Backlog (gated): tap-the-red-flag
 hotspot, URL-section explorer, daily 2-min challenge, named achievements
(Link Detective, Scam Spotter, Verification Pro, Account Protector). No public
leaderboard (report-aligned).

## Assessment & evidence

Pre-test (random A/B, once) → M1–M7 → post-test (opposite form) → certificate
at ≥4/5 + M1–M7 complete. Answer keys server-side only (`scenario_keys`, no
client policy). Evidence: unit + agreement suites, e2e flows, functional table
(`docs/testing.md`), pilot SUS + paired pre/post (indicative), screenshots.

## Open gates

Survey 2 (platform, session length, certificate, AI explainer), LASU ICT
official-domain list + report contact, ethics sign-off for pilot.

## Proposed content-schema extension (dev instructions follow separately)

`lessons.json` blocks gain `type` (`text | example | checkpoint | link-explore`)
plus optional `sources[]`; player renders per type. Scenarios unchanged.
Backward compatible: untyped blocks render as today.
