**PHISHING AWARENESS**

Complete Course Content Pack  
M1–M8

_Application-ready instructional content, practice scenarios and source register_

Prepared 30 November 2026 | Version 1.0

**CONTENT PRINCIPLE  
Teach transferable phishing and social-engineering skills. Use LASU and Nigerian contexts as relevant examples, not as the boundary of the curriculum. Every lesson should move from understanding to a decision the learner can practise.**

# 1. How to use this pack

This pack is designed for a self-paced, mobile-first anti-phishing learning application. It provides learner-facing explanations, examples, checkpoints, scenario exercises, feedback and implementation guidance. The content is original instructional writing informed by the project report and the public sources listed in the source register; it is not copied courseware.

## Evidence and design labels

- REPORT REQUIREMENT: directly follows the project report's scope, findings, proposed module sequence or system boundary.
- EXTERNAL GUIDANCE: factual security advice grounded in an identified external source.
- INSTRUCTIONAL DESIGN: a proposed teaching sequence, example, interaction or wording created for this application.

## Project-report alignment

The report identifies an awareness-to-recognition gap: 77.2% of the 101 respondents had heard of phishing, while 34.7% said they understood what it is and how it works. In scenario items, 31.7% identified the registered domain in a deceptive university-style URL and 31.7% chose independent verification for a WhatsApp grant lure. The report also records WhatsApp reward lures as a prominent exposure channel and bank-impersonation OTP calls as another important vector. These are findings from the report's Phase 1 sample, not claims about all students.

The report's system scope is a self-paced anti-phishing prototype with micro-learning, simulated WhatsApp/email/SMS/voice-call scenarios, a deterministic static URL inspector, pre/post assessment, progress tracking and a non-credit completion certificate. It explicitly excludes live phishing campaigns, collection of passwords or sensitive credentials, penetration testing, and claims that the link inspector can guarantee safety.

The report marks Phase 2 preference results, final certificate inclusion/pass mark and some optional features as pending. This pack therefore does not present those decisions as confirmed student preferences. The proposed lesson durations below follow the report where available; M1–M3 durations are suggested implementation estimates pending confirmation against the complete design specification.

## Learning model

Use a repeated behavioural cue throughout the course: STOP, CHECK, VERIFY. STOP means pause before acting. CHECK means inspect the request, sender, destination and context. VERIFY means use a separate, trusted route to confirm the request. This is an instructional mnemonic for the application, not a quoted formal standard.

# 2. Course map

| **ID** | **Module**                     | **Time**         | **Instructional focus**                                                                      |
| ------ | ------------------------------ | ---------------- | -------------------------------------------------------------------------------------------- |
| M1     | Understanding phishing         | 6 min (proposed) | Define phishing/social engineering; understand channels and attacker goals.                  |
| M2     | Understanding suspicious links | 8 min (proposed) | Read URLs, identify registered domains, subdomains, paths and deceptive structures.          |
| M3     | Verify before you trust        | 7 min (proposed) | Independently verify unexpected requests, offers and account notices.                        |
| M4     | Pressure tactics               | 8 min (report)   | Recognise trust, authority, urgency, fear of account loss and curiosity.                     |
| M5     | Calls, OTPs and impersonation  | 5 min (report)   | Refuse OTP/PIN disclosure and use independent callback routines.                             |
| M6     | Lock down your accounts        | 8 min (report)   | Unique passwords, password managers, MFA and login reviews.                                  |
| M7     | Real or fake? Mixed practice   | 10 min (report)  | Distinguish legitimate and fraudulent prompts without becoming over-suspicious.              |
| M8     | Final check and certificate    | 8 min (report)   | Opposite-form post-test and completion outcome; certificate rules remain a product decision. |

# M1 · Understanding phishing

**Estimated duration:** 6 minutes (proposed)

**Why this module exists:** The report found that familiarity with the word phishing exceeded functional understanding. Learners need a clear definition and a mental model of how deceptive communications work.

## Learning objectives

- Explain phishing in plain language.
- Distinguish phishing from the broader idea of social engineering.
- Identify common channels: email, SMS, messaging apps, social platforms, phone calls and deceptive websites.
- Recognise that attackers may seek credentials, personal/financial information, money, or an action such as opening a file or approving a sign-in.

## Learner-facing lesson sequence

**1\. Start with a familiar situation**  
You receive a message that appears to come from a bank, delivery company, university office or friend. It asks you to confirm information, claim a benefit, pay a fee or open a link. The message may look ordinary. The important question is not only who it appears to come from, but what it is asking you to do and whether the request can be independently confirmed.

**2\. What phishing means**  
Phishing is a deceptive attempt to obtain information, access or an action by pretending to be a person or organisation the recipient may trust. A phishing attempt can arrive through email, text message, messaging apps, social media, phone calls or a website. It may ask for a password, bank details, an OTP, a payment, a download or a sign-in.

**3\. Social engineering**  
Social engineering is the broader use of manipulation to influence someone into revealing information, bypassing a safeguard or taking an action. Phishing is one common form. Attackers may exploit trust, familiarity, authority, urgency, fear, curiosity or the promise of a reward.

**4\. What the attacker wants**  
The goal is not always to steal a password immediately. A message may try to make you transfer money, share a verification code, install an app, approve a login, disclose personal information or forward a message to other people.

**5\. The first response**  
Use STOP, CHECK, VERIFY. Pause. Inspect what is being requested and where any link leads. Then contact the organisation or person using a channel you already know or independently locate, not the contact details supplied in the suspicious message.

## Applied scenario

A WhatsApp message says: "Congratulations! You have been selected for a student support grant. Submit your details today to receive ₦50,000. Forward this to five classmates." The message uses a familiar university context and a reward. Do not open the link or forward it. Check whether the grant is announced on an independently reached official channel and contact the relevant office through a contact route you already trust.

## Knowledge check

**Checkpoint: Which statement best describes phishing?**

- A. Any message containing a link.
- B. A deceptive attempt to obtain information, access, money or an action by impersonating a trusted source.
- C. Only emails sent with spelling mistakes.

**Correct answer:** B.

**Feedback:** A is too broad: legitimate messages can contain links. C is too narrow: phishing can be polished and can arrive through many channels. Phishing is defined by deception and the action or information being sought, not by one visual clue.

## Practical takeaways

- Phishing can arrive through more than email.
- A familiar logo, name or tone does not prove a request is genuine.
- Focus on the request, the destination and independent verification.
- Pause before sharing, paying, downloading or signing in.

**Source mapping:** \[S1\], \[S2\], \[S3\]

# M2 · Understanding suspicious links

**Estimated duration:** 8 minutes (proposed)

**Why this module exists:** The report records difficulty identifying the registered domain in a deceptive URL. This is a priority practical skill and directly supports the static link inspector.

## Learning objectives

- Separate a URL's scheme, hostname, path and query components at a basic level.
- Identify the registered domain and distinguish it from subdomains and paths.
- Explain why HTTPS does not prove that a website is legitimate.
- Recognise common deceptive URL structures without treating any single indicator as conclusive.

## Learner-facing lesson sequence

**1\. A link is an address, not a guarantee**  
A URL tells a browser where to go. The visible text in a message may differ from the actual destination. On a computer, hovering can reveal a destination; on a phone, use the app's link-preview or copy-link feature only when safe and available. Do not open a suspicious link just to inspect it.

**2\. Read the hostname from right to left**  
In a hostname such as portal.example.com, the registered domain is example.com and portal is a subdomain. In lasu.edu.ng.account-check.com, the registered domain is account-check.com; lasu.edu.ng appears only as text to the left of it. A brand or institution name inside a longer hostname does not make that organisation the domain owner.

**3\. Domain, subdomain and path**  
Consider <https://portal.example.com/students/login>. The scheme is https. The hostname is portal.example.com. The registered domain is example.com. The path is /students/login. The path is content on the host; it does not change who controls the domain.

**4\. HTTPS is not a trust badge**  
HTTPS encrypts the connection between the browser and the website. It does not prove that the website is honest, officially affiliated with a brand, or safe to enter credentials into. A phishing website can also use HTTPS.

**5\. Other structures to notice**  
Be cautious with unexpected URL shorteners, misspelled or look-alike names, IP-address hosts, confusing extra subdomains, and URLs containing user information before an @ symbol. Internationalised domain names can use characters that resemble Latin letters. These are inspection cues, not proof by themselves.

**6\. Use the inspector carefully**  
The application's inspector should parse the URL locally or through deterministic static parsing, display the hostname and registered domain, and explain structural red flags. It should not fetch the submitted page. Its result is not a malware scan, reputation check or safety guarantee.

## Applied scenario

A message says "LASU portal maintenance: confirm your account" and includes <https://lasu.edu.ng.account-check.com/login>. The registered domain is account-check.com, not lasu.edu.ng. The correct response is not to sign in. Reach the portal by entering a known official address yourself or using a saved trusted bookmark, then check for an announcement.

## Knowledge check

**Checkpoint: In <https://lasu.edu.ng.account-check.com/login>, what is the registered domain?**

- A. lasu.edu.ng
- B. account-check.com
- C. /login

**Correct answer:** B. account-check.com

**Feedback:** The hostname ends in account-check.com. The text lasu.edu.ng is a subdomain label controlled within that hostname, not proof of a LASU-controlled domain. /login is a path. HTTPS only describes the connection encryption; it does not establish legitimacy.

## Practical takeaways

- Read the hostname, not just the brand-like words in it.
- Separate registered domain, subdomain and path.
- HTTPS does not mean a site is trustworthy.
- Never use the inspector's lack of a warning as proof that a URL is safe.

**Source mapping:** \[S1\], \[S2\], \[S4\]

# M3 · Verify before you trust

**Estimated duration:** 7 minutes (proposed)

**Why this module exists:** The report found that only 31.7% selected independent verification for a hypothetical WhatsApp grant lure. It calls for active verification workflows, not simply ignoring messages.

## Learning objectives

- Explain why ignoring or deleting a suspicious request may not resolve a legitimate concern.
- Choose an independent verification channel.
- Recognise unsafe verification methods, including replying to the suspicious message or calling its supplied number.
- Apply verification to grants, fees, account warnings and requests from familiar contacts.

## Learner-facing lesson sequence

**1\. Why verification matters**  
A suspicious message can be false, but the subject it mentions may be real. A grant, timetable, payment or account notice could exist independently of the message. The safest approach is to verify the claim through a channel that does not depend on the message.

**2\. What independent means**  
Do not use the phone number, email address, link or QR code provided in the message as your only route to confirmation. Instead, open the organisation's known app, type a trusted website address yourself, use a previously saved contact, or ask the person through a separate conversation you already use.

**3\. Verify the request, not just the sender name**  
Ask: Is this request expected? Is this the normal process? Is the amount, deadline or action consistent with what the organisation normally communicates? Does an independently reached official source confirm it?

**4\. When the message appears to come from someone you know**  
A familiar account can be compromised or impersonated. Contact the person using a different, previously known channel. Do not rely on the same account that sent the unusual request.

**5\. What to do after checking**  
If the request is confirmed through a trusted channel, continue through that channel rather than the message link. If it cannot be confirmed, do not share information, send money or forward it. Report it through the messaging platform or organisation's published reporting route where available.

## Applied scenario

A class group member forwards a "₦50,000 grant" message and says several people have already registered. You should independently check the relevant organisation's official announcements or contact it using a known route. Do not use the form or phone number in the forwarded message as your verification source.

## Knowledge check

**Checkpoint: A message claims your account will be suspended unless you call the number in the message. What is the safest verification step?**

- A. Call the supplied number and ask if the warning is real.
- B. Reply and ask the sender to prove their identity.
- C. Contact the organisation using a number or website you independently know is genuine.

**Correct answer:** C.

**Feedback:** The supplied number and reply channel are controlled by the sender and may connect you to the impersonator. Independent verification uses a separate trusted route.

## Practical takeaways

- Verify the claim using a channel independent of the message.
- Do not trust a phone number or link simply because it is included in the notice.
- A familiar sender account can be compromised.
- If confirmation is unavailable, pause rather than guess.

**Source mapping:** \[S1\], \[S2\], \[S3\]

# M4 · Pressure tactics

**Estimated duration:** 8 minutes (report)

**Why this module exists:** The report maps this module to trust, authority, urgency, fear of account loss and curiosity. The objective is to help learners notice emotional pressure before acting.

## Learning objectives

- Identify authority, urgency, fear, curiosity, familiarity and reward cues.
- Explain how pressure can reduce careful evaluation.
- Separate the emotional tone of a message from evidence that it is genuine.
- Choose a pause-and-verify response under time pressure.

## Learner-facing lesson sequence

**1\. The pressure is part of the message**  
A phishing message often tries to shape how quickly you respond. The sender may claim to be a bank, administrator, lecturer, support agent or friend. It may say your account will be closed, a payment will be reversed, a grant will expire or a parcel cannot be delivered.

**2\. Common pressure cues**  
Authority: "This is the account security team." Urgency: "Act in 10 minutes." Fear: "Your account will be permanently disabled." Curiosity: "See who viewed your profile." Familiarity: using a known name, class or recent event. Reward: "You have been selected for a cash benefit."

**3\. Why these cues work**  
When a message creates fear, excitement or time pressure, it can make immediate action feel more important than checking. The cue itself does not prove fraud, but it is a reason to slow down and examine the request.

**4\. Replace urgency with a routine**  
STOP: do not act just because the message says time is running out. CHECK: inspect what it asks you to do and whether the channel and destination make sense. VERIFY: contact the organisation or person independently.

**5\. Do not overcorrect**  
Legitimate organisations sometimes send urgent notices. Urgency alone does not prove phishing. The decision should come from the combined evidence and independent confirmation, not one word or emotion.

## Applied scenario

An email appears to come from a learning platform and says: "Your mailbox will be deleted in 15 minutes. Sign in here to retain access." The urgency is designed to rush a sign-in. Do not use the link. Open the service using a saved bookmark or known address and check account notices there.

## Knowledge check

**Checkpoint: Which is the safest interpretation of an urgent deadline in an unexpected message?**

- A. It proves the message is fraudulent.
- B. It is a pressure cue; pause and verify the request independently.
- C. It means you should act quickly and investigate afterwards.

**Correct answer:** B.

**Feedback:** Urgency can appear in both legitimate and fraudulent communications. Treat it as a reason to slow down and verify, not as a standalone verdict.

## Practical takeaways

- Notice authority, urgency, fear, curiosity, familiarity and reward cues.
- Emotion is not evidence of authenticity.
- A real deadline can be checked through a trusted channel.
- Do not let a countdown replace verification.

**Source mapping:** \[S1\], \[S2\], \[S5\]

# M5 · Calls, OTPs and impersonation

**Estimated duration:** 5 minutes (report)

**Why this module exists:** The report calls for refusing OTP/PIN disclosure and using an independent callback routine. It notes a small but important proportion of respondents might disclose an OTP during a bank-impersonation call.

## Learning objectives

- Explain what an OTP or verification code does.
- Recognise phone-based impersonation and vishing.
- Refuse requests to disclose OTPs, PINs or authentication codes to another person.
- End an unexpected call and independently contact the organisation using a trusted number.

## Learner-facing lesson sequence

**1\. What an OTP does**  
A one-time password or verification code is used to confirm a sign-in, transaction or account action. It is intended for the account holder to enter into the service's legitimate flow. If you give a code to someone who contacts you, that person may be able to complete the action the code was designed to approve.

**2\. How vishing works**  
Voice phishing, often called vishing, uses a phone call or voice message to impersonate a bank, service provider, support desk, government office or someone you know. The caller may sound confident, know some personal details or claim there is an urgent problem.

**3\. The non-disclosure rule**  
Do not read out an OTP, PIN, password or recovery code to a caller or send it in chat. Treat an unexpected request for a code as a serious warning. Do not approve a login prompt you did not initiate.

**4\. The independent callback routine**  
End the unexpected call. Find the organisation's contact number independently, such as from its official app, a bank card or a previously verified website. Call that number yourself and ask whether the issue is real. Do not redial a number supplied by the caller.

**5\. If you already shared a code**  
Contact the relevant service or financial institution immediately through a trusted channel. Ask them to secure the account or transaction. Change affected credentials through the genuine service, review recent activity and follow the provider's recovery instructions.

## Applied scenario

A caller says they are from your bank's fraud team. They claim a transfer is pending and ask you to read the six-digit code sent to your phone so they can cancel it. Do not share the code. End the call and contact the bank through a trusted number or official app.

## Knowledge check

**Checkpoint: A caller says they need the OTP sent to your phone to stop a fraudulent transaction. What should you do?**

- A. Read the OTP because the caller says they are protecting you.
- B. Share only the first three digits.
- C. Do not disclose it; end the call and contact the bank independently.

**Correct answer:** C.

**Feedback:** An OTP can authorise an action. A caller's claim of being a security agent does not make it safe to disclose. Sharing only part of a code is not a safe compromise.

## Practical takeaways

- Never disclose OTPs, PINs, passwords or recovery codes to callers or chat contacts.
- Do not approve sign-in prompts you did not initiate.
- End unexpected calls and independently call the organisation.
- If you disclosed a code, contact the service immediately.

**Source mapping:** \[S1\], \[S2\], \[S6\]

# M6 · Lock down your accounts

**Estimated duration:** 8 minutes (report)

**Why this module exists:** The report explicitly identifies unique passwords, password managers, two-factor authentication and login reviews as the module's instructional focus.

## Learning objectives

- Explain why password reuse creates risk across multiple services.
- Choose unique passwords and understand how password managers help.
- Explain how multi-factor authentication adds a second check.
- Review account activity and respond to unfamiliar sign-ins.

## Learner-facing lesson sequence

**1\. One password should not unlock everything**  
If you reuse a password and one service is compromised, an attacker may try the same password on your other accounts. Use a different password for each important account, especially email, financial services and social accounts.

**2\. Password managers**  
A password manager stores and helps generate unique passwords, reducing the need to remember each one. Protect the password manager with a strong master password and available multi-factor protection. Use a reputable manager and secure its recovery method.

**3\. Multi-factor authentication**  
MFA adds another proof of identity beyond the password, such as an authenticator-app code, a security key or an approval prompt. It can reduce the risk from a stolen password. Prefer phishing-resistant methods such as passkeys or security keys where supported; otherwise use the strongest practical option offered by the service.

**4\. Be careful with approval prompts**  
Do not approve a sign-in request you did not initiate. Repeated unexpected prompts may indicate someone is trying to access your account. Deny the request and review account security.

**5\. Review activity and recovery options**  
Periodically check recent sign-ins, devices, active sessions and recovery email/phone details. If you see activity you do not recognise, use the provider's account-security process, change the password from the genuine site, sign out unfamiliar sessions where possible and secure your recovery channels.

**6\. Protect the email account first**  
Your email account may be used to reset other accounts. Give it a unique password, enable MFA and keep its recovery options current. Avoid sharing recovery codes or storing them in an exposed place.

## Applied scenario

You receive an authenticator prompt while you are not trying to sign in. The safest action is to deny it, avoid interacting with any unexpected caller or message about the prompt, and review account activity by opening the service through a known route.

## Knowledge check

**Checkpoint: Why should important accounts have unique passwords?**

- A. A unique password makes phishing impossible.
- B. It limits the chance that a password exposed on one service can unlock another account.
- C. It means MFA is no longer useful.

**Correct answer:** B.

**Feedback:** Unique passwords reduce password-reuse risk, but they do not prevent phishing or every form of account compromise. MFA remains an important additional layer.

## Practical takeaways

- Use a unique password for every important account.
- Use a password manager to generate and store strong passwords.
- Enable MFA, preferably a phishing-resistant method when available.
- Deny unrequested sign-in prompts and review unfamiliar activity.

**Source mapping:** \[S1\], \[S2\], \[S7\]

# M7 · Real or fake? Mixed practice

**Estimated duration:** 10 minutes (report)

**Why this module exists:** The report explicitly requires a balance of legitimate and fraudulent prompts because some respondents misclassified a legitimate timetable email or could not classify it. The goal is accurate judgement, not suspicion of everything.

## Learning objectives

- Classify messages using multiple indicators rather than one superficial cue.
- Distinguish suspicious requests from ordinary legitimate communications.
- Choose a safe next action when a message is uncertain.
- Explain why the evidence supports the chosen classification.

## Learner-facing lesson sequence

**1\. Your goal is accurate judgement**  
A good security habit is not to label every unexpected message as a scam. Some legitimate messages contain links, deadlines or institutional language. Look at context, sender, destination, requested action and whether the request can be confirmed independently.

**2\. A practical decision sequence**  
Ask: Was I expecting this? Does the sender address or account make sense? What is being requested? Does the destination match the claimed organisation? Is there pressure to disclose a secret, pay unexpectedly or bypass a normal process? Can I confirm it through a separate trusted channel?

**3\. Choose an action, not just a label**  
Possible actions include proceed through a known official channel, verify independently, report as suspicious, or do nothing until more information is available. If a message is legitimate but the link is unexpected, navigate to the service independently rather than using the link.

**4\. Learn from the evidence**  
After each choice, show which details supported it and which details were not decisive. For example, a professional logo is weak evidence; a matching known sender and independently confirmed notice are stronger evidence.

## Applied scenario

Complete the following three mini-cases. Case A: A timetable email arrives from a known departmental mailing list, contains no credential request, and the timetable is also visible after you open the school's known portal. Case B: A WhatsApp contact you do not know offers a cash reward if you enter your bank details through a shortened link. Case C: A classmate messages from their usual account asking you to urgently send money to a new account and says not to call. For A, treat the notice as plausible and confirm through the known portal. For B, do not submit details; independently verify the offer. For C, contact the classmate through a different known channel before taking action.

## Knowledge check

**Checkpoint: Which item is the strongest reason to classify Case A as likely legitimate?**

- A. It contains a logo.
- B. The timetable is independently visible after opening the known portal, and the message does not request sensitive information.
- C. It arrived during the school week.

**Correct answer:** B.

**Feedback:** A logo can be copied and timing is weak evidence. Independent confirmation through a known portal is stronger. This exercise deliberately includes a legitimate notice so learners do not equate every link or institutional message with phishing.

## Practical takeaways

- Use multiple indicators and context.
- A logo, polished design or familiar name is not proof.
- Legitimate messages can contain links; verify unexpected actions independently.
- When uncertain, use a known route rather than the supplied link.

**Source mapping:** \[S1\], \[S2\], \[S3\]

# M8 · Final check and certificate

**Estimated duration:** 8 minutes (report)

**Why this module exists:** The report proposes an opposite-form post-test to reduce item memorisation and a non-credit completion certificate, while the exact pass mark and certificate decision are marked pending.

## Learning objectives

- Demonstrate transfer of the course's core recognition and response skills.
- Apply STOP, CHECK, VERIFY across multiple channels.
- Explain a safe response to suspicious URLs, offers, calls and account prompts.
- Reflect on one protective action to apply after the course.

## Learner-facing lesson sequence

**1\. Before you begin**  
The final assessment should use a parallel question form rather than repeating the pre-test items verbatim. It should assess the same learning outcomes with different examples, wording and channel combinations.

**2\. Assessment approach**  
Present a balanced set of legitimate and fraudulent scenarios across WhatsApp, email, SMS, calls and URLs. Ask learners to classify or choose the safest action, then provide feedback after submission. Do not reveal the correct answer before a scored attempt is complete.

**3\. What success means**  
The goal is not to memorise red flags. It is to pause, inspect the request, identify what is being asked, and verify through a separate trusted channel. Include at least one legitimate message and one uncertain case.

**4\. Completion and next steps**  
After the assessment, show the learner their result, topic-level strengths and areas to revisit. A certificate can record course completion, but it should not imply formal accreditation or professional certification. The project report marks certificate inclusion and the pass threshold as pending product decisions.

## Applied scenario

Final assessment blueprint: 10 items, two per channel family or skill cluster, balanced across legitimate and fraudulent cases. Suggested coverage: (1) phishing definition, (2) registered domain, (3) independent verification, (4) urgency/authority cue, (5) OTP call, (6) password reuse, (7) MFA prompt, (8) legitimate timetable notice, (9) WhatsApp reward lure, (10) mixed email/URL case. Use Form A for pre-test and Form B for post-test, with comparable difficulty and mapped learning outcomes.

## Knowledge check

**Checkpoint: What is the most important habit to carry into everyday digital activity?**

- A. Treat every message containing a link as fraudulent.
- B. STOP, CHECK, VERIFY before acting on unexpected requests.
- C. Trust messages that use official logos.

**Correct answer:** B.

**Feedback:** A creates false alarms and can make legitimate communication harder to use. C relies on an easily copied visual cue. The course teaches a repeatable decision process that combines inspection and independent verification.

## Practical takeaways

- Use STOP, CHECK, VERIFY across all channels.
- Assess the request and destination, not just appearance.
- Verify independently when the request is unexpected or sensitive.
- Revisit lessons where your assessment shows uncertainty.

**Source mapping:** \[S1\], \[S2\], \[S3\], report assessment design

# 3. Scenario bank for the practice engine

The following scenario records are authored for training. They are fictional examples and must not use real credentials, live malicious destinations or actual people's personal information. All domains shown with example.com or other reserved example domains are illustrative.

| **ID** | **Channel**          | **Classification**          | **Pattern**                   | **Evidence cues**                                                                                   | **Expected safe action**                                                                      | **Modules** |
| ------ | -------------------- | --------------------------- | ----------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------- |
| SC-01  | WhatsApp             | Fraudulent                  | Reward / grant lure           | Unexpected cash benefit; shortened link; request for personal or bank details; forwarding pressure. | Do not submit details; verify through an independently reached organisation channel.          | M1,M3,M4,M7 |
| SC-02  | Email                | Legitimate-looking / verify | Timetable notice              | Known mailing list; no sensitive request; notice independently visible on known portal.             | Open known portal independently and confirm; do not classify solely by logo or link presence. | M7,M8       |
| SC-03  | URL                  | Fraudulent                  | Misleading subdomain          | <https://lasu.edu.ng.account-check.com/login>; registered domain is account-check.com.              | Do not sign in; reach portal through known address/bookmark.                                  | M2,M7       |
| SC-04  | Call                 | Fraudulent                  | Bank OTP impersonation        | Caller claims a transfer is pending and asks recipient to read out an OTP.                          | Refuse, end call, independently call bank.                                                    | M5          |
| SC-05  | SMS                  | Suspicious                  | Delivery fee / account update | Unexpected fee request and link; sender identity unclear.                                           | Do not pay through link; check delivery/account via known provider app or site.               | M2,M3,M4    |
| SC-06  | Messaging app        | Suspicious                  | Compromised familiar contact  | Known contact requests urgent transfer to a new account and discourages calling.                    | Confirm through another known channel before transfer.                                        | M3,M4,M7    |
| SC-07  | Authenticator prompt | Suspicious                  | Unrequested login approval    | A login approval prompt appears when learner is not signing in.                                     | Deny; review account activity via known route; secure account.                                | M6          |
| SC-08  | Email                | Suspicious                  | Mailbox suspension threat     | Unexpected 15-minute countdown and sign-in link.                                                    | Do not use link; inspect service through known address and independently verify.              | M2,M4,M7    |