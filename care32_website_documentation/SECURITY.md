# CARE 32 Website — Security, Privacy and Compliance Requirements

**Purpose:** Define the minimum security and privacy controls for the public clinic website. This document is an engineering checklist, not legal advice.

## 1. Security baseline

- Serve every page over HTTPS.
- Redirect HTTP to HTTPS.
- Use secure, HttpOnly and SameSite cookies if sessions are ever required.
- Keep PHP, the operating system and dependencies patched.
- Disable detailed PHP errors and stack traces in production.
- Keep configuration, logs, backups and database dumps outside the public web root.
- Use least-privilege database users.
- Do not expose PHP configuration, `.env`, Git folders, source maps, logs or backup files.
- Use security headers appropriate to the application.
- Apply rate limiting to public endpoints.
- Monitor hosting security notices and certificate expiry.

## 2. Data collection policy

### Phase 1 default

The website is informational. It should not request or store patient health information. Click-to-call and verified map directions are preferred to an online form.

### Optional callback request

Only enable after written clinic approval and privacy/legal review. Collect the minimum fields needed to return a call:

- Name.
- Phone number.
- Preferred callback window (optional).
- Branch (where multiple branches are active).
- Consent/privacy-notice record where required by the selected lawful basis.

Do not collect symptoms, diagnosis, medication, treatment history, date of birth, dental images, X-rays, reports or other clinical details. Remove free-text fields unless a specific need is approved. The interface must say that a callback request is not an appointment confirmation and must not be used for emergencies.

## 3. Web application controls

### Input and output

- Validate all input on the server using allow-lists and length limits.
- Normalise phone values before storage; do not trust browser-only validation.
- Escape all untrusted values at output using context-appropriate escaping such as `htmlspecialchars()`.
- Use prepared statements/PDO parameters for every SQL query.
- Reject unexpected methods, content types and oversized request bodies.
- Return generic error messages to visitors; keep safe diagnostic details in protected logs.

### CSRF and spam

- Use CSRF tokens for state-changing requests.
- Add rate limits per IP/session and honeypot or equivalent anti-spam controls.
- Use a third-party CAPTCHA only after privacy and accessibility review.
- Do not rely on hidden form fields as a security boundary.

### Sessions and authentication

- No admin login in Phase 1.
- If added, use strong password hashing, MFA where practical, session ID regeneration after login, short idle timeout and account lockout/rate limiting.
- Require role-based access and separate staff accounts.
- Never place passwords or authentication tokens in URLs.

### Database

- Use a dedicated database account with only required permissions.
- Encrypt callback phone numbers at application layer if the feature is enabled.
- Keep database credentials outside source control.
- Do not grant public database access.
- Do not expose database errors or record IDs in public responses.

## 4. Hosting and deployment security

- Use staging before production.
- Production deployment requires explicit approval.
- Store FTP/SFTP/API keys only in GitHub or host secrets.
- Use a dedicated deployment account with the minimum access required.
- Use SFTP where supported; if only FTP is available, use secure transport supported by the provider and rotate credentials.
- Exclude `.env`, tests, logs, local config, SQL dumps and development dependencies from the release package.
- Back up files and database before each release.
- Verify direct web requests cannot read private files.
- Keep `main`/production protected; do development on `dev` or approved feature branches.

## 5. Privacy notice requirements

Before collecting any personal data, the clinic must approve a privacy notice that explains in plain language:

- Who controls the data and how to contact them.
- Which exact data fields are collected.
- Why each field is needed.
- The lawful basis and consent mechanism where applicable.
- Whether a hosting, email or notification provider processes the information.
- How long the information is retained and how deletion works.
- How a person can withdraw consent or exercise applicable rights.
- How a person can raise a privacy grievance.
- Whether information is transferred to any third-party service/provider.

Do not claim that the website is “100% secure” or that data is never shared unless that statement is demonstrably true.

## 6. Regulatory and legal review checklist

The clinic owner must consult the appropriate licensing authority or qualified legal/regulatory adviser before launch. The project should prepare for the following topics:

### West Bengal clinical-establishment information

Rule 22 of the West Bengal Clinical Establishment (Registration, Regulation and Transparency) Rules, 2017 describes a public information brochure and says the public domain includes a website maintained by the clinical establishment. It lists information including services, medical staff names/qualifications/availability, item-wise charges, patient rights and grievance information, and requires information in English and the local language. Confirm whether and how each requirement applies to this particular clinic and licence category. Build a patient-information page and Bengali content capability so the clinic can publish the approved information.

Reference: [Rule 22 — West Bengal Clinical Establishment Rules](https://indiankanoon.org/doc/149984961/).

### Dental professional regulation

The National Dental Commission Act, 2023 brought specified provisions into force from 19 March 2026. Section 59 contains transitional provisions for rules and regulations from the previous framework until superseded. The earlier Revised Dentists (Code of Ethics) Regulations, 2014 include provisions on factual clinic websites and prohibit misleading claims and improper solicitation. Confirm which current code, regulations and State Dental Council requirements govern the clinic and each practitioner at launch.

References:
- [National Dental Commission Act, 2023 — India Code](https://www.indiacode.nic.in/handle/123456789/19795)
- [19 March 2026 Gazette commencement notification](https://egazette.gov.in/WriteReadData/2026/271096.pdf)
- [Revised Dentists Code of Ethics Regulations, 2014 — NDC website](https://dciindia.gov.in/Rule_Regulation/Gazette_Notification_reg_DCI_Revised_Dentists_Code_of_Ethics_Regulations_2014_27.06.2014.pdf)

### NMC 2026 public notice — scope needs review

A National Medical Commission public notice dated 6 October 2026 sets out ethical advertising and public-communication guidelines for hospitals/medical institutions and Registered Medical Practitioners. Dental professionals have a separate National Dental Commission framework. Do not assume the NMC notice automatically governs an individual dentist, or that it is irrelevant to a clinic registered as a clinical establishment. Have the clinic's legal adviser determine its scope for this website and its content. Regardless, the site must remain factual, non-misleading and privacy-respecting.

Reference: [NMC / Ministry of Health public notice and guidelines dated 6 October 2026](https://dghs.mohfw.gov.in/uploads/assets/OahOjy6wickTqGkmIsSskCKWQGvccbLnO4EguaE2.pdf).

### Digital Personal Data Protection

The Digital Personal Data Protection Rules, 2025 were notified with phased commencement. The Gazette states that Rules 1, 2 and 17–21 commenced on publication; Rule 4 commences one year after publication; and Rules 3, 5–16, 22 and 23 commence eighteen months after publication. For the 13 November 2025 Gazette, that means different requirements become effective on different dates. Check the latest Gazette notifications and provisions in force at the actual launch date. Build for clear notices, minimum collection, controlled access, security, retention and deletion rather than waiting for a deadline.

Reference: [Digital Personal Data Protection Rules, 2025 — Gazette of India](https://egazette.gov.in/WriteReadData/2025/267650.pdf).

### Advertising and consumer communication

All public claims must be factual and capable of substantiation. Avoid unsupported rankings, guaranteed outcomes, comparative superiority, fake reviews, pressure tactics and claims that could mislead patients. Obtain legal review before adding promotional material, paid ads, awards, ratings or testimonials.

References:
- [ASCI Code](https://www.ascionline.in/the-asci-code/)
- [NMC 2026 notice](https://dghs.mohfw.gov.in/uploads/assets/OahOjy6wickTqGkmIsSskCKWQGvccbLnO4EguaE2.pdf) — scope must be determined as noted above.

## 7. Images, patient privacy and AI-generated content

- Do not use identifiable patient images, records, testimonials or clinical photographs in the initial website.
- Obtain documented permission and specific legal review before any patient-related material is considered.
- Do not generate a synthetic person and present them as a real doctor or patient.
- Do not manipulate a clinical result or create AI-generated before/after treatment examples.
- Use AI-generated illustrations only when clearly illustrative and not presented as actual clinic equipment, actual treatment outcomes or real staff.
- Prefer genuine, owner-approved clinic photographs without identifiable patients.

## 8. Cookies, analytics and third parties

- No non-essential trackers by default.
- Document all analytics and embedded services.
- Do not load third-party maps until needed if an external map link is sufficient.
- If a map embed is used, assess third-party requests and disclose them in the privacy notice as appropriate.
- Do not use session replay or advertising pixels.
- Do not send form data, phone numbers or other personal information in analytics events.

## 9. Security headers

Configure and test a suitable baseline. Example policies must be adapted to actual script, font and image sources before enforcement:

- `Strict-Transport-Security` after HTTPS is fully verified.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin` (or stricter where compatible).
- `Permissions-Policy` to disable unused browser features.
- A restrictive `Content-Security-Policy` with explicit trusted sources; avoid blindly copying a policy that breaks the site.
- Clickjacking protection through `frame-ancestors` in CSP or compatible header.

## 10. Incident response

If a suspected compromise or personal-data incident occurs:

1. Restrict access or disable the affected form/endpoint.
2. Preserve relevant logs securely; do not edit evidence.
3. Notify the clinic's designated technical and privacy contacts.
4. Determine what data and systems may have been affected.
5. Rotate affected credentials and patch the cause.
6. Follow the clinic's legal notification and response obligations after consulting the responsible adviser.
7. Document the incident and post-incident actions.

## 11. Pre-launch security checklist

- [ ] HTTPS and redirect verified.
- [ ] No secrets or credentials in Git history or deployed public files.
- [ ] `.env`, logs, backups, Git metadata and SQL files cannot be downloaded.
- [ ] PHP production error display is off.
- [ ] Database has least-privilege user (if database is enabled).
- [ ] Every query is parameterised.
- [ ] All output is escaped.
- [ ] Form uses CSRF and rate limiting (if enabled).
- [ ] No health-data fields or uploads.
- [ ] Privacy notice approved.
- [ ] Data retention and deletion owner identified (if data is collected).
- [ ] Third-party scripts reviewed.
- [ ] Backup and restore procedure tested.
- [ ] Clinic/legal owner has approved public claims and disclosures.
