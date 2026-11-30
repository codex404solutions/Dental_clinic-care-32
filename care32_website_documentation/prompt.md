# Master Prompt — Build the CARE 32 Dental Clinic Website

Act as a principal product designer, senior PHP developer, accessibility specialist and security-conscious technical lead.

I am building a high-quality website for **CARE 32 Dental Clinic & Implant Centre**, initially focused on its Chingrighata location in Kolkata, West Bengal, India.

Your job is to review the project documentation and the existing repository, then design and implement a complete, production-quality informational website. Do not build only a homepage or a static visual mockup. All pages must share one professional design system and work correctly on mobile, tablet and desktop.

## First: read and obey the documentation

Read these files before coding:

- `PRD.md`
- `ARCHITECTURE.md`
- `RULES.md`
- `DATABASE.md`
- `SECURITY.md`
- `DESIGN.md`
- `TASKS.md`
- `MEMORY.md`
- `DEVELOPMENT_PROMPT.md`

The documentation is the project contract. If instructions conflict, prioritise privacy, security, source accuracy and the explicit owner-approved decisions in `MEMORY.md`. Record unresolved conflicts instead of silently guessing.

## Website goals

- Present the clinic in a modern, premium and trustworthy way.
- Make clinic identity, Chingrighata address, phone, verified hours and directions easy to find.
- Explain only the dental services confirmed by the clinic.
- Present factual practitioner information, qualifications, registration details and availability.
- Make patient information, fees, privacy and grievance details easy to understand.
- Support English and Bengali content.
- Provide excellent mobile usability, fast loading, accessibility and local SEO.
- Keep the technical system simple and easy to maintain on PHP shared hosting.

## Required pages

1. Home
2. About the Clinic
3. Treatments / Services
4. Individual confirmed treatment information pages
5. Doctors / Practitioners
6. Patient Information
7. Contact & Location
8. Privacy Notice
9. Website Disclaimer

## Design direction

Create a refined dental-clinic visual identity using deep navy, teal and soft neutral backgrounds. Use confident typography, generous whitespace, clean grids, subtle borders and restrained shadows. Make it look carefully designed rather than like a downloaded generic medical template.

Use the design tokens and interaction requirements in `DESIGN.md`. The site must not overflow horizontally on a 320 px mobile screen. Keep navigation, cards, typography, spacing, images, buttons and footer consistent across all pages.

Use genuine clinic assets only with permission. If no suitable photograph is available, use a clean typographic layout or a clearly illustrative dental graphic. Never make an AI-generated person appear to be an actual doctor or patient of the clinic.

## Technical direction

Use PHP 8.2+ with semantic HTML, custom responsive CSS and small vanilla JavaScript modules. Use MySQL only if a real approved feature needs persistence. Do not introduce a large SPA framework, microservices, CMS or admin panel without a clear reason and owner approval.

Build shared templates/components and keep clinic data in one source of truth. The code must be modular, readable, secure and compatible with the target shared-hosting environment.

## Content and fact safety

The available material contains provisional information only:

- The public Chingrighata listing shows B/112 S. C. Banerjee Road, Gagan Sarkar Road, Kolkata, West Bengal 700010 and +91 90513 99960.
- The signboard shows the names Dr. Neha Roy and Dr. Prakash Mishra, BDS (Hons.), WBUHS.
- The signboard shows +91 99030 68902 as another number, but a separate public listing associates that number with a Narkeldanga address. Do not use it for Chingrighata without confirmation.
- The signboard shows evening 6 PM–9 PM and Sunday closed. The morning schedule is unclear.
- “We Care for Your Smile” appears on the signboard; exact approved brand wording is pending.

Do not invent missing facts. Use internal placeholders and keep unverified content unpublished. Do not mix Chingrighata and Narkeldanga addresses, hours, phone numbers, photos, reviews or ratings.

Do not invent treatments, doctor specialties, experience, registration numbers, clinic history, fees, facilities, emergency availability, ratings or testimonials. Ask the project owner for confirmation when an essential fact blocks publication; meanwhile build the reusable page structure without publishing the unverified claim.

## Healthcare communication rules

Write in factual, clear and respectful language. Do not use “best”, “No. 1”, “guaranteed”, “100% success”, “painless”, “miracle” or similar unsupported claims. Do not create patient testimonials, fake ratings, before/after galleries, cure promises or promotional offers. Do not diagnose or prescribe for website visitors.

Every service page must explain that treatment suitability, options and cost depend on an individual dental examination. The clinic/practitioner must review clinical copy before launch.

## Privacy and security rules

Phase 1 is informational. Do not create patient login, records, diagnosis, prescription, image-upload or medical-history features. Do not collect health data. Do not build a callback/appointment form unless the clinic owner approves the purpose, minimal fields, privacy notice, retention policy and security controls.

Use output escaping, prepared statements, server-side validation, CSRF protection, rate limits, HTTPS and protected configuration. Keep secrets out of Git. Do not add trackers or analytics by default. Read `SECURITY.md` and `DATABASE.md` before implementing data storage or integrations.

## Development workflow

1. Inspect the existing repository and current branch.
2. Work only on `dev` or an approved feature branch; never implement directly on `main`.
3. Preserve useful existing project files and branding.
4. Implement all pages, not just the homepage.
5. Test every screen size and all links/actions.
6. Update `TASKS.md` and `MEMORY.md` after changes.
7. Prepare a staging build and report remaining owner approvals.
8. Do not deploy to production without explicit owner approval.

## Final quality bar

The final website must:

- Look professional and consistent on every page.
- Be fully responsive from small mobile to large desktop.
- Have no horizontal overflow or broken layouts.
- Use semantic HTML and accessible controls.
- Load quickly and use optimised images.
- Have working navigation, telephone links, directions and language controls.
- Have unique page titles, meta descriptions, canonical URLs, sitemap and correct structured data based only on verified facts.
- Contain no dummy reviews, false claims, broken links, missing assets or unapproved medical information.
- Be safe to deploy to the approved hosting environment.

Start by inspecting the repository and reporting the implementation plan and any factual blockers. Then implement the highest-priority unblocked tasks from `TASKS.md` in small, testable steps. Do not stop after presenting a plan; continue with implementation wherever the repository and permissions allow.
