# Testing Evidence (F13)

## Unit
- `npm run test`: inspector (8 core + guards), dataset agreement 54/54, content validation, RLS migration checks.
- `npm run validate:content` checks counts, parity, zod, forbidden word.

## E2E (Playwright)
- `tests/e2e/inspect.spec.ts`: Item 15 highlight + verdict without sign-in.
- `tests/e2e/flows.spec.ts`: inspect → modules → practice smoke flow.
- Run: `npx playwright test` (needs `npm run dev` or uses webServer).

## Functional table (fill during pilot)
| ID | Steps | Expected | Actual | Pass |
|----|-------|----------|--------|------|
| F-01 | Sign up with consent | Account + profile with consent_at | | |
| F-02 | Pre-test Form A/B | Random form, server-scored, once only | | |
| F-03 | Finish M2 lesson | Resume position after re-login | | |
| F-04 | Answer practice scenario | Feedback + red flags, attempt saved | | |
| F-05 | Inspect Item 15 URL | account-check.com highlighted, red_flags | | |
| F-06 | Post-test + certificate | 4/5+ and M1–M7 → code + valid verify | | |

## Pilot
- 10–20 students, SUS questionnaire, paired pre/post (indicative, no control).
- Screenshots of every main screen for Chapter 4.7.
