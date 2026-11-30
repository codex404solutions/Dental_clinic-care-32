# CARE 32 Website — Project Memory and Decision Log

This file preserves stable project facts and decisions for future developers and AI coding sessions. Update it whenever the owner confirms a fact or approves a change.

## 1. Project identity

- Project: CARE 32 Dental Clinic & Implant Centre website.
- Primary launch target: Chingrighata, Kolkata, West Bengal, India.
- Proposed domain: `care32dentalclinic.net`.
- Existing signboard tagline: “We Care for Your Smile” (confirmation pending).
- Goal: a high-quality, mobile-first, factual, patient-friendly clinic website.
- Phase 1 is an informational website, not a patient-record or diagnosis system.

## 2. Source inventory and confidence

| Source | What it supports | Confidence / caveat |
|---|---|---|
| User-provided signboard photograph | Clinic naming, tagline, two doctor names/qualifications as printed, two phone numbers, visible evening schedule and Sunday closure | Primary visual reference; details may be outdated or hard to read |
| User-provided Magicpin listing | Chingrighata branch label, B/112 S. C. Banerjee Road / Gagan Sarkar Road address, +91 90513 99960, listed domain | Third-party directory; owner must confirm |
| User-pasted AI overview | Possible nearby Narkeldanga listing and second Care 32 location information | Treat as research lead, not source of truth |
| Official/regulatory references in PRD and SECURITY | Regulatory and privacy planning requirements | Check amendments and applicability at launch |
| Clinic owner/practitioners | Final authority for business and clinical content, subject to law | Written confirmation required |

## 3. Provisional clinic facts

These are not cleared for final publication until confirmed:

- Public name: CARE 32 Dental Clinic / CARE 32 Dental Clinic And Implant Centre.
- Chingrighata address: B/112, S. C. Banerjee Road, Gagan Sarkar Road, Kolkata, West Bengal 700010.
- Public listing phone: +91 90513 99960.
- Other number printed on signboard: +91 99030 68902.
- Signboard names: Dr. Neha Roy and Dr. Prakash Mishra.
- Signboard qualification text: BDS (Hons.), WBUHS.
- Signboard schedule: Evening 6:00 PM–9:00 PM; Sunday closed.
- Morning schedule is unreadable/unclear in the supplied photograph.
- The signboard references ex-house-surgeon experience at Dr. R. Ahmed Dental Hospital and Calcutta National Medical College & Hospital; exact wording and clinician attribution need verification.

## 4. Branch separation — critical

A public listing at 139, Narkeldanga Main Road, Kolkata 700011 uses +91 99030 68902. The Chingrighata listing at B/112 S. C. Banerjee Road uses +91 90513 99960.

**Do not** merge these into a single address or branch. Do not copy Narkeldanga hours, Google rating, reviews, directions or photos into Chingrighata. Add the Narkeldanga branch only after owner confirmation and collection of its independent branch record.

## 5. Locked architecture decisions

- Server-rendered PHP, semantic HTML, custom CSS and small vanilla JS modules.
- MySQL is optional; default first release should work without a database.
- No SPA or microservices for this project.
- No CMS/admin login in Phase 1 unless the owner approves a clear need.
- Shared-hosting compatibility is preferred.
- Development on `dev` or approved feature branches; never implement on `main`.
- Staging first. Production deployment only after explicit owner approval.

## 6. Locked design decisions

- Premium, calm, clean and approachable look.
- Navy/teal/light-neutral palette from `DESIGN.md`, pending owner approval.
- Mobile-first and WCAG 2.2 AA target.
- Avoid a generic hospital template, heavy animations and exaggerated marketing.
- Use actual approved clinic imagery; never depict AI-generated people as clinic staff or patients.
- No testimonials, before/after galleries or promotional patient stories in the default launch.
- No doctor portraits in the default design; any future use needs owner and regulatory review.

## 7. Locked content and privacy decisions

- Public content must be factual and verified.
- No invented treatment list, credentials, specialist titles, fees, opening hours, awards, equipment or emergency services.
- No “best”, “No. 1”, “guaranteed”, “100% success” or “painless” claims.
- English and Bengali content support is required; Bengali copy needs human review.
- Do not collect health data in Phase 1.
- Prefer click-to-call and verified map directions.
- Callback form is off by default and requires privacy/legal approval.
- A callback request must never be represented as a confirmed booking.

## 8. External research notes (checked 28 November 2026)

- Magicpin Chingrighata page identifies the Chingrighata address, +91 90513 99960 and the proposed domain.
- The linked domain did not load in the research check (502 response). This is not proof that it is unavailable to normal visitors; inspect it in a browser and verify DNS/hosting ownership.
- The second number +91 99030 68902 appears in the supplied signboard and a separate Narkeldanga public listing.
- West Bengal Clinical Establishment Rules, Rule 22, describe public information to be made available through a website where maintained, with English and local-language information. Confirm applicability and current state requirements.
- National Dental Commission Act, 2023 specified provisions commenced 19 March 2026; section 59 contains transitional provisions. Check current dental ethics guidance at launch.
- The previous Revised Dentists (Code of Ethics) Regulations, 2014 contain a provision allowing factual clinic websites and treatment/fee information while disallowing misleading claims. Confirm the currently applicable framework with an appropriate adviser.
- NMC issued a separate public notice on ethical advertising and public communication on 6 October 2026. Do not assume applicability to dentists without legal advice; dental practitioners have the National Dental Commission framework.
- DPDP Rules, 2025 have phased commencement. Recheck the current effective provisions before enabling any form or analytics.

## 9. Unresolved questions

- Exact official clinic name and logo assets.
- Is the initial site only for Chingrighata or a multi-branch brand website?
- Does the Chingrighata address also use “Tangra” as an accepted local-area label?
- Does phone +91 99030 68902 belong to the Chingrighata branch or Narkeldanga only?
- Are the signboard's doctors still practising at this location?
- Exact professional registration numbers and registration authority.
- Current service list, fees and schedule.
- Clinical-establishment registration/licence number and required patient disclosures.
- Owner's privacy/grievance contact and approved policy text.
- Hosting plan, domain control, existing repository and production approval contact.

## 10. Update protocol

When new information arrives:

1. Record the date and source.
2. Label it `OWNER_CONFIRMED`, `PUBLIC_LISTING`, `USER_SUPPLIED` or `UNVERIFIED`.
3. Update this file and the relevant PRD/DB/content file.
4. Remove stale assumptions rather than silently retaining conflicting facts.
5. If a branch contact, address, doctor, qualification, service, fee or schedule changes, update all branch-specific pages and structured data together.

## 11. Prompt continuity

At the start of a new AI coding session:

1. Read `PRD.md`.
2. Read `ARCHITECTURE.md` and `RULES.md`.
3. Read `SECURITY.md` and `DATABASE.md` before creating forms, storage or integrations.
4. Read `DESIGN.md` before changing any UI.
5. Read `TASKS.md` and pick the next unblocked task.
6. Read this file to recover approved decisions and unresolved facts.
7. Use `DEVELOPMENT_PROMPT.md` as the execution contract.

Do not ask the owner to repeat facts that are already confirmed in this file. Do not promote provisional facts to confirmed status without evidence.
