# CARE 32 Website — Implementation Backlog

**Status values:** `TODO`, `IN_PROGRESS`, `BLOCKED`, `DONE`  
**Rule:** Do not mark a content task as DONE until the clinic has confirmed the underlying fact.

## Phase 0 — Owner discovery and source verification

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-001 | Confirm exact public/business name: CARE 32 Dental Clinic or CARE 32 Dental Clinic And Implant Centre. | P0 | TODO |
| T-002 | Confirm whether Phase 1 covers Chingrighata only or multiple branches. | P0 | TODO |
| T-003 | Confirm exact Chingrighata postal address, entrance and map pin. | P0 | TODO |
| T-004 | Confirm whether “Tangra” is an accurate locality label for the target location. | P1 | TODO |
| T-005 | Confirm primary phone +91 90513 99960 for Chingrighata. | P0 | TODO |
| T-006 | Confirm whether +91 99030 68902 belongs to Chingrighata, Narkeldanga or another location. | P0 | TODO |
| T-007 | Confirm current opening hours, morning sessions, evening sessions, weekly closure and holidays. | P0 | TODO |
| T-008 | Confirm current practitioner names, spelling, qualifications, registration body/numbers and branch availability. | P0 | TODO |
| T-009 | Confirm the exact wording and relevance of the ex-house-surgeon statement on the signboard. | P1 | TODO |
| T-010 | Confirm treatments actually available at the Chingrighata branch. | P0 | TODO |
| T-011 | Collect current item-wise consultation and treatment charges approved for display. | P1 | TODO |
| T-012 | Collect clinical-establishment licence/registration details and identify required patient-information disclosures. | P0 | TODO |
| T-013 | Confirm grievance contact/process and patient-rights information. | P1 | TODO |
| T-014 | Confirm approved logo, photos, domain ownership, hosting and deployment access. | P0 | TODO |
| T-015 | Obtain owner/practitioner/legal approval for public medical copy and imagery. | P0 | TODO |

## Phase 1 — Product and content preparation

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-101 | Finalise page map and navigation using `PRD.md`. | P0 | TODO |
| T-102 | Approve colour palette, typography and layout direction in `DESIGN.md`. | P1 | TODO |
| T-103 | Prepare English homepage copy from verified clinic facts. | P0 | TODO |
| T-104 | Prepare About page copy and have the clinic approve it. | P1 | TODO |
| T-105 | Prepare the list of clinic-confirmed services. | P0 | TODO |
| T-106 | Write plain-language treatment information for approved services; obtain practitioner review. | P1 | TODO |
| T-107 | Prepare practitioner cards using verified qualifications and registration details. | P0 | TODO |
| T-108 | Prepare patient information, fees, rights and grievance sections. | P0 | TODO |
| T-109 | Prepare Bengali translations and obtain fluent human review. | P1 | TODO |
| T-110 | Prepare privacy notice and disclaimer for owner/legal review. | P0 | TODO |
| T-111 | Create content approval log with approver and approval date. | P1 | TODO |

## Phase 2 — Project setup and architecture

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-201 | Inspect the existing repository and hosting setup before changing files. | P0 | TODO |
| T-202 | Create or use the approved `dev` branch. Do not develop on `main`. | P0 | TODO |
| T-203 | Set up PHP project structure and front-controller/routing approach. | P0 | TODO |
| T-204 | Configure local development and PHP linting. | P0 | TODO |
| T-205 | Define content/configuration source of truth for branches, hours, clinicians and services. | P0 | TODO |
| T-206 | Implement shared layout, navigation, footer, button and card components. | P0 | TODO |
| T-207 | Add the CSS design tokens and responsive type/spacing scale. | P0 | TODO |
| T-208 | Decide whether MySQL is required; default to no database. | P0 | TODO |
| T-209 | If needed, create versioned MySQL migrations from `DATABASE.md`. | P2 | TODO |

## Phase 3 — Public website pages

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-301 | Build responsive homepage. | P0 | TODO |
| T-302 | Build About the Clinic page. | P1 | TODO |
| T-303 | Build Treatments index and approved treatment detail template. | P0 | TODO |
| T-304 | Build Doctors/practitioners page. | P0 | TODO |
| T-305 | Build Patient Information page. | P0 | TODO |
| T-306 | Build Contact & Location page. | P0 | TODO |
| T-307 | Build privacy notice and website disclaimer pages. | P0 | TODO |
| T-308 | Add English/Bengali language support. | P1 | TODO |
| T-309 | Add verified phone, map and hours blocks from one branch-specific data source. | P0 | TODO |
| T-310 | Add a branch-aware route/data model while publishing only the approved Chingrighata branch. | P1 | TODO |

## Phase 4 — Forms and integrations (conditional)

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-401 | Confirm whether a callback form is required. If not, do not build one. | P1 | TODO |
| T-402 | Obtain approved data fields, privacy notice, retention period and access owner. | P0 | BLOCKED |
| T-403 | Build minimal callback request with server validation and CSRF protection. | P2 | BLOCKED |
| T-404 | Add rate limiting and spam controls. | P2 | BLOCKED |
| T-405 | Add clinic notification via approved clinic mailbox. | P2 | BLOCKED |
| T-406 | Test deletion/retention workflow. | P2 | BLOCKED |
| T-407 | Add official WhatsApp link only if the clinic confirms ownership and number. | P2 | TODO |

## Phase 5 — SEO and content quality

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-501 | Add unique page titles and meta descriptions. | P0 | TODO |
| T-502 | Add canonical URLs and Open Graph metadata. | P1 | TODO |
| T-503 | Generate sitemap.xml and robots.txt. | P0 | TODO |
| T-504 | Add Dentist/LocalBusiness structured data from confirmed branch facts only. | P1 | TODO |
| T-505 | Validate structured data and ensure no fabricated ratings/reviews. | P0 | TODO |
| T-506 | Add descriptive image alt text and optimise images. | P0 | TODO |
| T-507 | Ensure Narkeldanga data and reviews are not present on Chingrighata pages. | P0 | TODO |
| T-508 | Proofread all English/Bengali content and medical claims. | P0 | TODO |

## Phase 6 — Security, accessibility and QA

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-601 | Apply security headers and HTTPS configuration. | P0 | TODO |
| T-602 | Verify private files/configuration are not publicly accessible. | P0 | TODO |
| T-603 | Confirm no health-data fields or uploads exist. | P0 | TODO |
| T-604 | Run PHP lint and remove warnings/errors. | P0 | TODO |
| T-605 | Test all links, phone actions, maps and navigation. | P0 | TODO |
| T-606 | Test at widths 320, 360, 390, 768, 1024 and 1440 px. | P0 | TODO |
| T-607 | Check for horizontal overflow and broken layouts on every page. | P0 | TODO |
| T-608 | Run keyboard-only and screen-reader smoke tests. | P0 | TODO |
| T-609 | Check colour contrast and focus visibility. | P0 | TODO |
| T-610 | Run Lighthouse and optimise large images/layout shifts. | P1 | TODO |
| T-611 | Test Android Chrome, iOS Safari and desktop Chrome/Firefox/Edge. | P1 | TODO |
| T-612 | Get clinic/practitioner/legal sign-off on all public content. | P0 | BLOCKED |

## Phase 7 — Staging and production release

| ID | Task | Priority | Status |
|---|---|---:|---|
| T-701 | Create staging deployment and verify domain/SSL. | P0 | TODO |
| T-702 | Verify production deployment credentials are stored as secrets. | P0 | TODO |
| T-703 | Back up current production site/database before replacing anything. | P0 | TODO |
| T-704 | Obtain explicit owner approval for production launch. | P0 | BLOCKED |
| T-705 | Deploy the approved release. | P0 | TODO |
| T-706 | Run post-deployment smoke tests and verify calls/maps. | P0 | TODO |
| T-707 | Submit sitemap to approved search tools if the clinic owns the accounts. | P1 | TODO |
| T-708 | Record release version, date and rollback instructions. | P1 | TODO |

## Release gates

### Gate A — Content ready

No branch, practitioner, service, schedule, fee or licence detail is published without verification and owner approval.

### Gate B — Technical ready

All routes work; responsive layout, accessibility, privacy and security checks pass; no placeholder content remains.

### Gate C — Legal/clinical ready

The clinic's responsible practitioner/owner approves health content and an appropriate adviser checks regulatory and privacy-sensitive elements.

### Gate D — Production ready

The owner approves the production URL, deployment, public phone number and map destination in writing.

## Definition of done

A task is complete when the implementation is committed to an approved development branch, tests are recorded, documentation is updated, content is verified where relevant, and the task has passed its required review. A production deploy is never implied by marking a development task done.
