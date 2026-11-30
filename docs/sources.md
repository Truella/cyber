# Source Register

Rule (from `docs/curriculum.md`): no lesson asserts a security fact without a
source entry. Keys below are exactly the course pack v1.0 register
(`docs/anti_phishing_course_pack_M1-M8.md`); nothing is renamed or reassigned.
Jigsaw and OWASP appeared in an earlier provisional mapping and were removed —
neither is in the pack register.

| Key | Source | Used for | URL | Verification status 2026-11-30 |
|---|---|---|---|---|
| S1 | Google — Avoid & report phishing emails | Phishing definition, impersonation, urgency lures, sender checks, hover-to-inspect, reporting (all modules) | https://support.google.com/mail/answer/8253?hl=en | Read in full |
| S2 | Cisco Networking Academy — Introduction to Cybersecurity | Fundamentals, sequencing (all modules) | https://www.netacad.com/courses/introduction-to-cybersecurity | Existence and free format confirmed via NIST catalogue entry; course text not re-read here |
| S3 | NIST NICE — Free and Low-Cost Online Cybersecurity Learning Content | Catalogue/disco­very reference (M1, M3, M7) | https://www.nist.gov/itl/applied-cybersecurity/nice/free-and-low-cost-online-cybersecurity-learning-content | Read in full |
| S4 | LASU project report, Chapters 1–4 (internal research source) | Findings, scope, module sequence (M2) | No external URL | Held project-side; figures quoted (77.2/34.7/31.7%) come from its Phase 1 sample |
| S5 | FTC — How To Recognize and Avoid Phishing Scams | Lure patterns, MFA categories, verify/respond flows, reporting (M4) | https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams | Read in full |
| S6 | Google — Turn on 2-Step Verification | Second-step options, phishing-resistant keys, never-share-codes rule (M5) | https://support.google.com/accounts/answer/185839 | Read in full |
| S7 | CISA Secure Our World tip sheet | Account protection basics (M6) | https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf | PDF not readable in this environment; cited as reference |

## Per-lesson mapping (matches pack tags)

| Lesson | Sources |
|---|---|
| L-M1-1, L-M1-2 | S1, S2, S3 |
| L-M2-1, L-M2-2 | S1, S2, S4 |
| L-M3-1, L-M3-2 | S1, S2, S3 |
| L-M4-1, L-M4-2 | S1, S2, S5 |
| L-M5-1, L-M5-2 | S1, S2, S6 |
| L-M6-1, L-M6-2 | S1, S2, S7 |
| L-M7-1, L-M7-2 | S1, S2, S3 |

## Maintenance

Re-review sources when lessons change or every 6 months, whichever comes first.
Update the `reviewed` date in `lessons.json` and rebuild the seed
(`npm run build:seed`). Every lesson must ship with its own `sources[]`
entry or content validation fails.
