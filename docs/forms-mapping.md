# Forms A/B Mapping (F4)

Both forms have 5 items with identical difficulty and topic spread.

| # | Form A | Form B | Module / Topic | Channel | Difficulty | Type |
|---|---|---|---|---|---|---|
| 1 | S-M2-A01 | S-M2-B01 | M2 link domain | url | 2 | phishing |
| 2 | S-M3-A02 | S-M3-B02 | M3 grant verification | whatsapp | 2 | phishing |
| 3 | S-M4-A03 | S-M4-B03 | M4 pressure tactic | sms / email | 2 | phishing |
| 4 | S-M5-A04 | S-M5-B04 | M5 OTP call | call | 1 | phishing |
| 5 | S-M7-A05 | S-M7-B05 | M7 genuine notice | email / sms | 2 | genuine |

Counts: A = 4 phishing + 1 genuine, B = 4 phishing + 1 genuine. Difficulty distribution both [1,2,2,2,2].

Answer keys are stored only in `scenario_keys` (service-role, no client select policy). `scenarios.options_public` carries ids and text only. `POST /api/assessment` (F7) will score server-side.
