# Content Source Register

Rule (from `docs/curriculum.md`): no lesson asserts a security fact without a
source entry. Each lesson in `content/lessons.json` carries `sources[]` with a
name, URL, and review date. Sources below are what each entry was checked
against on 2026-11-30 — including what could and could not be verified from
this environment (no live web search; single-page fetch only; no PDF support).

## References

| # | Source | Used for | URL | Verification status 2026-11-30 |
|---|---|---|---|---|
| S1 | Cisco Networking Academy, Introduction to Cybersecurity (free ~6h awareness course, Skills for All) | Fundamentals, sequencing (M1, M3) | https://skillsforall.com/course/introduction-to-cybersecurity | Existence + free format confirmed via NIST catalogue entry below; course text not re-read here |
| S2 | CISA phishing guidance (general-security postcard + joint phishing guidance) | Phishing indicators, links, passwords, MFA, reporting (all lessons) | https://www.cisa.gov/sites/default/files/2024-02/Update%20to%20Phishing%20General%20Security%20Postcard_01.01.2024.pdf · https://www.ic3.gov/CSA/2023/231018.pdf | Cited as reference; PDFs are not readable from this environment, full text not re-verified |
| S3 | NIST NICE free/low-cost learning catalogue | Discovering further materials; corroborated S1 | https://www.nist.gov/itl/applied-cybersecurity/nice/free-and-low-cost-online-cybersecurity-learning-content | Fetched and read in full; lists S1, educator resources, awareness training |
| S4 | Google Jigsaw Phishing Quiz | Recognition-exercise design (M2) | https://phishingquiz.withgoogle.com/ | Cited; app is JS-rendered, content not re-read here |
| S5 | OWASP web-security materials | URL/auth technical depth (M2) | https://owasp.org/ | Cited as reference; deep pages not re-read here |

## Per-lesson mapping

| Lesson | Sources |
|---|---|
| L-M1-1 Phishing in plain language | S2, S1 |
| L-M1-2 What attackers want, first response | S2, S1 |
| L-M2-1 The real domain | S2, S4, S5 |
| L-M2-2 Common link tricks | S2, S4, S5 |
| L-M3-1 Grants and giveaways | S2, S1 |
| L-M3-2 Verify before you trust | S2, S1 |
| L-M4-1 How pressure works | S2, S1 |
| L-M4-2 Replace urgency with a routine | S2, S1 |
| L-M5-1 Calls, OTPs and impersonation | S2, FTC |
| L-M5-2 The independent callback routine | S2, FTC |
| L-M6-1 Passwords that don't repeat | S2, FTC |
| L-M6-2 Prompts, activity and recovery | S2, FTC |
| L-M7-1 Judging, not just suspecting | S2, S1 |
| L-M7-2 Choose an action, learn from evidence | S2, S1 |

Pack tag crosswalk (course pack v1.0 tags lessons `[S1]`–`[S7]`; the pack file
contains no key for these tags — mapping below is the editor's provisional
resolution, to confirm against the pack's source register when available):
pack-S1 = S1 Cisco, pack-S2 = S2 CISA, pack-S4 on M2 = S4 Jigsaw.
Pack-S3 (M1/M3/M7/M8) reads as general background (mapped to S1/S2).
Pack-S5 (M4), pack-S6 (M5), pack-S7 (M6) have no confirmed identity yet —
those lessons carry the nearest verified references instead (FTC page, read
in full, for the OTP/MFA-heavy M5–M6), and the tags stay flagged here until
the key arrives.

## Maintenance

Re-review sources when lessons change or every 6 months, whichever comes first.
Update the `reviewed` date in `lessons.json` and rebuild the seed
(`npm run build:seed`). Every lesson must ship with its own `sources[]`
entry or content validation fails.
