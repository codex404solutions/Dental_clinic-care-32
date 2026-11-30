# CARE 32 Dental Clinic & Implant Centre — Product Requirements Document

**Document status:** Draft for clinic-owner review  
**Prepared:** 28 November 2026  
**Primary launch location:** Chingrighata, Kolkata, West Bengal, India  
**Proposed public domain:** `care32dentalclinic.net` (listed on the supplied Magicpin page; ownership and DNS access must be confirmed)

---

## 1. Product summary

Build a polished, fast, accessible and search-friendly website for **CARE 32 Dental Clinic & Implant Centre**. The website should help patients and families understand the clinic, view verified practitioner and service information, find the correct location, check clinic hours and contact the clinic.

The website is an informational and patient-contact website. It is **not** an electronic health-record system, diagnostic tool, telemedicine platform or online payment system.

### Product vision

Make it easy for a person in Chingrighata and nearby areas to find accurate information about CARE 32, understand what the clinic actually offers, and contact the clinic without confusion about branch, address, doctor availability or appointment confirmation.

### Primary outcomes

1. Patients can identify the correct Chingrighata branch and reach it using accurate contact and map information.
2. Patients can find factual information about clinic hours, clinicians, available services, fees and patient information.
3. The clinic can maintain accurate, consistent information across its website and public listings.
4. The website provides a professional, reassuring experience on low-end Android phones as well as desktop devices.
5. The website is structured so that another verified clinic branch can be added later without mixing addresses, clinicians, hours or contact details.

## 2. Background and source-of-truth policy

The project is based on:

- The user-provided photograph of the CARE 32 clinic signboard.
- The user-provided Magicpin listing for CARE 32 Dental Clinic And Implant Centre in Chingrighata.
- The public details pasted by the user in the project brief.
- The clinic owner's written confirmation, which is still required for several items.

### Provisional facts visible in supplied material

| Field | Provisional information | Status |
|---|---|---|
| Clinic name | CARE 32 Dental Clinic / CARE 32 Dental Clinic And Implant Centre | Confirm exact legal/public name |
| Tagline | We Care for Your Smile | Visible on signboard; confirm exact punctuation/capitalisation |
| Main target branch | Chingrighata, Kolkata | User brief and Magicpin listing |
| Chingrighata address | B/112, S. C. Banerjee Road, Gagan Sarkar Road, Kolkata, West Bengal 700010 | Public listing; owner must verify entrance/location wording |
| Primary public phone | +91 90513 99960 | Magicpin Chingrighata listing |
| Other phone on signboard | +91 99030 68902 | Visible on signboard; associated public listing points to Narkeldanga; do not label as Chingrighata contact until owner confirms |
| Clinician names | Dr. Neha Roy; Dr. Prakash Mishra | Visible on signboard; confirm spelling and current association |
| Qualifications | BDS (Hons.), WBUHS | Visible on signboard; obtain exact degree wording and registration details |
| Hours | Evening 6:00 PM–9:00 PM; Sunday closed | Visible on signboard; reconfirm current schedule |
| Morning hours | Not legible in supplied photograph | Do not publish until confirmed |
| Area label | Chingrighata | Public listing; user also mentions Tangra; confirm whether Tangra should be used in location copy |

**Branch separation rule:** A separate public listing for Care 32 at 139, Narkeldanga Main Road uses +91 99030 68902. It must not be merged with the Chingrighata branch, its reviews, address, directions or hours unless the clinic owner confirms that both locations are operated together and supplies branch-specific details.

### Facts that must never be guessed

- Dentist registration numbers, specialist credentials, years of experience or current availability.
- Clinical-establishment licence or registration number.
- Treatments, equipment, facilities, sedation options or emergency services not confirmed by the clinic.
- Consultation fees, treatment prices, insurance/TPA acceptance or payment methods.
- Appointment availability or confirmation.
- Patient review scores, testimonials, treatment outcomes or success rates.
- Exact morning hours, holiday hours, email address or WhatsApp number.

## 3. Target audiences

### A. Local patients
People living or working in Chingrighata and nearby localities who need clinic location, opening hours, contact details and basic treatment information.

### B. Parents and family members
People looking for understandable information before contacting a clinic for themselves, children or older family members.

### C. Patients comparing treatment options
People who need factual explanations of treatments and wish to ask the clinic about availability, suitability and fees. The website must not diagnose or recommend a treatment for an individual.

### D. Returning patients
People who already know the clinic and need the current phone number, hours, directions or patient information.

## 4. User needs and main journeys

### Journey 1 — Find and contact the clinic
1. A user opens the website from Google Search or a direct link.
2. The homepage clearly identifies CARE 32 and the Chingrighata location.
3. The user sees verified phone number, hours and address.
4. The user taps the phone link or opens map directions.

**Success:** The user reaches the correct branch without needing to search multiple listings.

### Journey 2 — Understand a service
1. The user opens the Treatments/Services page.
2. The user reads a plain-language explanation of a clinic-confirmed service.
3. The page explains that suitability, risks, alternatives and cost depend on a dentist's examination.
4. The user contacts the clinic for more information.

**Success:** The user understands the subject without being given a diagnosis or an exaggerated promise.

### Journey 3 — Check practitioner information
1. The user opens the Doctors page.
2. The user sees verified names, recognised qualifications, professional registration details and clinic availability.
3. The user contacts the clinic to confirm which practitioner is available.

**Success:** Practitioner information is transparent and does not imply unverified specialisation or superiority.

### Journey 4 — Check patient information
1. The user opens Patient Information.
2. The user sees clinic-confirmed fees, service availability, patient-rights information and grievance contact/process where applicable.
3. The user can read the content in English or Bengali.

**Success:** Important information is understandable and easy to find.

## 5. Scope

### Phase 1 — Website launch

- Responsive multi-page informational website.
- Home page with factual clinic introduction, location, hours and contact details.
- About the clinic page.
- Treatments/services index and individual service pages, limited to treatments confirmed by the clinic.
- Doctors/practitioners page with factual credentials, registration details and availability.
- Patient information page, including clinic-confirmed fees and required disclosures.
- Contact/location page with click-to-call and map directions.
- English and Bengali content structure. Bengali translation must be checked by a fluent human reviewer.
- Privacy notice, website disclaimer and grievance/contact details as applicable.
- Local SEO metadata, canonical URLs, sitemap, robots file and structured data based on verified facts.
- Accessibility, performance and cross-browser testing.
- Secure deployment to the clinic's approved hosting account.

### Phase 1 optional feature — Request a callback

This feature is **off by default**. Add it only after the clinic approves the workflow, privacy notice, data-retention policy and legal review.

If approved, collect only the minimum information needed to return a call: name, phone number, preferred callback window and branch. Do not ask for symptoms, diagnosis, medicines, medical history, dental images or document uploads. Submitting a request does not confirm an appointment; clinic staff must confirm separately.

### Out of scope for Phase 1

- Patient portal or patient login.
- Electronic dental records, diagnosis, prescriptions or treatment plans.
- Uploading X-rays, photographs, reports or medical documents.
- Online consultation or telemedicine.
- Online payment, EMI, coupons, discounts or promotional offers.
- Real-time doctor calendar or guaranteed appointment booking.
- Automated treatment recommendations, AI diagnosis or symptom checker.
- Public patient testimonials, before/after galleries or treatment-success claims.
- Unverified branch pages or combined reviews from differently located listings.

## 6. Information architecture

Recommended top navigation:

1. Home
2. About the Clinic
3. Treatments
4. Doctors
5. Patient Information
6. Contact & Location

Footer links:

- Privacy Notice
- Website Disclaimer
- Patient Information
- Grievance / Feedback Contact
- Branch contact and verified hours
- Language switcher

### Page requirements

#### Home
- Clear clinic name and Chingrighata location.
- Simple, factual introduction.
- Prominent contact and directions actions.
- A compact display of verified hours.
- Short links to treatments, practitioners and patient information.
- Real clinic photographs only after approval; no fabricated clinic imagery.

#### About the Clinic
- Clinic identity and factual background supplied by the owner.
- Actual premises and facilities only where verified.
- No unsupported statements such as “No. 1”, “best”, “most advanced” or “guaranteed results”.

#### Treatments
- Only services confirmed as currently available at this branch.
- Each service page: what the treatment generally is, why a dentist may consider it, what a consultation involves, and a note that suitability and fees are determined after examination.
- Do not imply every service is available every day or by every listed practitioner.

#### Doctors
- Verified name, recognised qualification, professional registration number, factual role and availability.
- Do not call a practitioner a specialist unless the relevant recognised specialist qualification is verified.
- Avoid promotional portraits and self-aggrandising profile copy. Use text-led factual profiles unless the clinic receives appropriate regulatory advice on imagery.

#### Patient Information
- Clinic-confirmed fee information and service availability.
- Patient-rights information and grievance process where applicable.
- Relevant licences/registration details, if the clinic is required and authorised to publish them.
- Plain-language English and Bengali content.

#### Contact & Location
- Correct branch name, full postal address, primary phone, verified hours and directions.
- Map link must point to the confirmed entrance/location.
- Clearly identify the branch; do not show an unconfirmed second phone number as its contact.

## 7. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The homepage must identify the clinic and target branch within the first screen on mobile. | Must |
| FR-02 | All telephone numbers must use working `tel:` links. | Must |
| FR-03 | The address and map destination must be verified by the clinic before launch. | Must |
| FR-04 | The hours display must be editable and must not show unconfirmed morning hours. | Must |
| FR-05 | Treatment pages must be generated only from owner-approved service records. | Must |
| FR-06 | Practitioner profiles must support qualification, registration number and branch availability fields. | Must |
| FR-07 | The site must support English and Bengali content. | Must |
| FR-08 | The interface must work at 320 px width without horizontal scrolling. | Must |
| FR-09 | Contact links must remain usable with JavaScript disabled. | Must |
| FR-10 | The site must include privacy and disclaimer content reviewed by the owner. | Must |
| FR-11 | The site must support adding another branch without mixing branch data. | Should |
| FR-12 | An optional callback form must include server-side validation, spam controls and consent capture. | Could |
| FR-13 | Content changes must be possible without editing unrelated page templates. | Should |
| FR-14 | The website must expose sitemap.xml and robots.txt. | Must |

## 8. Non-functional requirements

### Performance
- Mobile-first rendering and minimal JavaScript.
- Target Lighthouse mobile performance score of 90+ where practical, without sacrificing accessibility or content accuracy.
- Optimised WebP/AVIF images with sensible fallbacks and explicit dimensions.
- Avoid autoplay video, heavy animation libraries and unnecessary third-party embeds.

### Accessibility
- Target WCAG 2.2 AA.
- Full keyboard access, visible focus, meaningful headings, descriptive labels and alt text.
- Sufficient text contrast and controls large enough for touch.
- Respect `prefers-reduced-motion`.

### SEO
- Unique title and meta description for each indexable page.
- One clear H1 per page and logical heading order.
- Local business/dentist structured data only from confirmed details.
- No fabricated review markup, star ratings or review snippets.
- Natural location language; do not keyword-stuff or use “best dentist” claims.

### Reliability
- No broken internal links or missing assets.
- Contact information must be consistent across header, footer and contact page.
- Graceful error handling for optional forms.
- Daily backups if a database is enabled.

### Privacy and security
- No health information collection in Phase 1.
- No public storage of form data or file uploads.
- HTTPS required.
- No secrets committed to Git.
- Privacy notice and data flows must be reviewed before enabling any form or tracking.

## 9. Content and brand direction

### Brand foundation
- Name: CARE 32 Dental Clinic / CARE 32 Dental Clinic And Implant Centre (confirm final wording).
- Existing signboard tagline: “We Care for Your Smile” (confirm exact copy).
- Visual direction: calm, modern, clinical, warm and locally recognisable.
- Suggested palette and typography are defined in `DESIGN.md`.

### Writing style
- Plain, respectful English; simple Bengali translations.
- Explain dental terms without frightening language.
- Use factual language such as “Contact the clinic to ask about availability.”
- Avoid pressure-based or promotional language.

### Disallowed copy by default
- “Best dentist in Kolkata”, “No. 1”, “100% success”, “guaranteed cure”, “painless treatment”, “miracle”, “permanent solution”.
- Unsupported claims about the number of patients treated, years of experience, awards or rankings.
- Testimonials or patient stories without a specific legal and ethical review. The default is not to publish them.

## 10. Analytics and success measurement

Use privacy-minimising analytics only after owner approval. Do not record form contents, phone numbers or health-related data in analytics.

Suggested measures:
- Organic search impressions and clicks for the correct branch.
- Click-to-call events (count only; never log the number entered by a visitor).
- Map-direction link clicks.
- Page speed and accessibility results.
- Broken links and outdated content findings.

Do not use conversion targets that encourage unnecessary treatment or patient solicitation.

## 11. Acceptance criteria

The website is ready for launch only when:

- [ ] Clinic owner confirms exact clinic name and Chingrighata address.
- [ ] Primary and secondary phone numbers are confirmed by branch.
- [ ] Opening hours and holiday schedule are confirmed.
- [ ] Clinician names, qualifications, professional registration numbers and availability are verified.
- [ ] Available services and published fees are approved.
- [ ] Clinical-establishment registration/licence details and required patient information are reviewed.
- [ ] English and Bengali copy is approved.
- [ ] Privacy, disclaimer and grievance content is approved.
- [ ] Every form, link, map and phone action is tested.
- [ ] Mobile, tablet and desktop layouts pass QA.
- [ ] Accessibility and basic security checks pass.
- [ ] The clinic gives written approval to publish and the owner approves production deployment.

## 12. Owner inputs still required

1. Confirm whether this website represents only Chingrighata or multiple branches.
2. Confirm the branch address and whether “Tangra” should appear in local SEO copy.
3. Confirm the clinic's primary and secondary phone numbers for each branch.
4. Confirm current opening hours, including morning sessions and holidays.
5. Provide verified dentist registration numbers and exact qualifications.
6. Confirm treatments currently offered at Chingrighata.
7. Provide current consultation fees and item-wise charges approved for public display.
8. Provide clinical-establishment licence/registration details and patient-rights/grievance information as applicable.
9. Provide approved logo, real clinic photographs and any brand assets.
10. Confirm domain, hosting, email and who may approve production deployment.

## 13. External references checked

Information checked on 28 November 2026. This is a product and engineering brief, not a legal opinion.

- [Magicpin — CARE 32 Dental Clinic And Implant Centre, Chingrighata](https://magicpin.in/Kolkata/Chingrighata/Healthcare/Care-32-Dental-Clinic-And-Implant-Centre/store/1604430) — listing contains the Chingrighata address, +91 90513 99960 and a link to `care32dentalclinic.net`.
- [West Bengal Clinical Establishment Rules, 2017 — Rule 22](https://indiankanoon.org/doc/149984961/) — includes public-domain/website information brochure and English plus local-language requirements. Confirm applicability and current amendments with the licensing authority.
- [National Dental Commission Act, 2023 — India Code](https://www.indiacode.nic.in/handle/123456789/19795) — dental regulatory framework.
- [Gazette notification dated 19 March 2026](https://egazette.gov.in/WriteReadData/2026/271096.pdf) — commencement of specified NDC Act provisions.
- [Revised Dentists (Code of Ethics) Regulations, 2014 — National Dental Commission site](https://dciindia.gov.in/Rule_Regulation/Gazette_Notification_reg_DCI_Revised_Dentists_Code_of_Ethics_Regulations_2014_27.06.2014.pdf) — legacy code text; the NDC Act contains transitional provisions. Obtain current professional/regulatory advice before publication.
- [Digital Personal Data Protection Rules, 2025 — Gazette](https://egazette.gov.in/WriteReadData/2025/267650.pdf) — phased commencement; design for privacy and check the provisions in force at launch.
- [ASCI Code](https://www.ascionline.in/the-asci-code/) — general advertising truthfulness guidance.
