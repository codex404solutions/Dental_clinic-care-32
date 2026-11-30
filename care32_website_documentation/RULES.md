# CARE 32 Website — Project Rules and Guardrails

These rules are mandatory for developers, designers and AI coding agents working on this project.

## 1. Source-of-truth rules

1. Treat `PRD.md`, `MEMORY.md` and owner-approved content as the project source of truth.
2. The supplied signboard photograph and the Chingrighata Magicpin listing are reference sources, not proof that every detail is still current.
3. Mark every unverified fact as `PENDING_OWNER_CONFIRMATION` in internal content/configuration.
4. Never invent clinic history, credentials, registration numbers, fees, service availability, opening hours, equipment, emergency coverage or awards.
5. Do not combine the Chingrighata and Narkeldanga branches. A shared phone number is not proof that the locations are the same branch.
6. If public sources disagree, show no disputed detail publicly until the owner confirms it.
7. Keep the source URL and date checked for important external facts in the content notes.

## 2. Medical and professional-content rules

1. Use factual, restrained and patient-friendly language.
2. Do not write “best”, “No. 1”, “top dentist”, “guaranteed”, “100% success”, “painless”, “miracle”, “permanent cure” or similar superiority/outcome claims.
3. Do not create fake reviews, testimonials, patient stories, ratings or endorsements.
4. Do not publish patient photos, X-rays, treatment records, before/after images or identifiable clinical details in the initial release.
5. Do not call a dentist a specialist without verifying the appropriate recognised qualification and current registration.
6. List qualification and professional registration data exactly as verified. Do not infer a registration number from a name or college.
7. A service may be published only after the clinic confirms it is currently offered at the relevant branch.
8. Explain treatments generally. Do not diagnose, prescribe, recommend an individual treatment or estimate a result for a visitor.
9. Do not publish promotional discounts, coupons, contest, cashback or referral incentives without legal review and explicit clinic approval.
10. Do not imply an appointment is confirmed just because a contact or callback request was submitted.
11. Do not present a general education article as a substitute for dental consultation.
12. The owner must approve clinical copy and its regulatory suitability before publication.

## 3. Privacy rules

1. Phase 1 must not collect health information.
2. Do not request symptoms, diagnosis, medical history, medicines, pregnancy status, date of birth, health documents or dental images in a public form.
3. Do not add a free-text field to the callback form unless a documented need and privacy review approve it.
4. Do not add patient accounts, records, prescription features or a patient database to this project.
5. Any optional form must have a clear privacy notice, explicit and recorded consent where required, server-side validation, CSRF protection, spam controls and a defined retention/deletion process.
6. Never expose contact requests or database records through public URLs.
7. Do not put personal data in application logs, analytics events, URLs, email subject lines or error messages.
8. Do not add advertising pixels, session replay or third-party tracking by default.
9. Do not share data with external providers unless the clinic has approved the integration and reviewed the relevant privacy terms.
10. Keep privacy and security requirements current with the provisions of the DPDP Act, Rules and other applicable law in force at deployment.

## 4. Design rules

1. Follow `DESIGN.md` and keep the visual system consistent across every page.
2. Mobile-first is mandatory. No page may overflow horizontally at 320 px.
3. Use semantic HTML and accessible controls.
4. Avoid generic template layouts, crowded cards, excessive gradients, distracting motion and oversized text.
5. Use only clinic-owned, licensed or otherwise approved images.
6. Do not use an AI-generated image as if it were a real photograph of the clinic, its doctors, patients or equipment.
7. Do not reuse unrelated Care 32 businesses' logos, photos, reviews or location assets.
8. Keep the clinic's approved name and logo proportions intact. Do not redraw or recolour an existing logo without approval.
9. Respect reduced-motion settings.
10. Include visible focus states, readable contrast and descriptive link text.

## 5. Code rules

1. Prefer simple, modular and maintainable PHP, HTML, CSS and JavaScript.
2. Keep rendering templates separate from data/configuration and business logic.
3. Escape output by default. Use prepared statements for every database query.
4. Validate all external input on the server; browser validation is only a convenience.
5. Use descriptive names, small functions and consistent formatting.
6. Do not add libraries or packages without a clear need.
7. Do not use inline JavaScript for application logic.
8. Do not leave debug statements, test credentials, TODO placeholders or sample data in production.
9. Do not create a CMS, admin account or hidden route that is not documented.
10. Add tests or repeatable manual QA steps for new behaviours.
11. Do not suppress PHP errors as a substitute for fixing them. Disable detailed errors in production and log safely.
12. Keep dependencies updated and remove unused ones.

## 6. Git and deployment rules

1. Do all development on a feature branch based on `dev` or directly on `dev` as agreed by the project owner.
2. Never commit implementation work to `main` or the production branch.
3. Never force-push, reset, delete or rewrite shared branches without explicit approval.
4. Never deploy to production automatically from an unreviewed commit.
5. Stage and test first; production deployment requires explicit owner approval.
6. Keep `.env`, passwords, SSH keys, FTP credentials, database credentials and private certificates out of Git.
7. Use repository/hosting secrets for deployment credentials.
8. Exclude backups, logs, temporary files and development packages from the public deployment.
9. Before deployment, back up the current production files and database if one exists.
10. Keep the deployment workflow in `.github/workflows/deploy.yml` only if the owner approves GitHub Actions deployment.

## 7. Content publication workflow

Every public content item must pass this sequence:

1. Draft from verified source material.
2. Mark any missing facts as pending.
3. Obtain clinic-owner confirmation.
4. Obtain practitioner/clinical review for treatment or practitioner content.
5. Obtain legal/regulatory review where the content could be considered advertising, a professional claim or a disclosure.
6. Review English and Bengali versions together.
7. Publish to staging and proofread on mobile.
8. Record who approved the content and when.

## 8. Performance and quality rules

- Avoid large uncompressed images and unnecessary third-party scripts.
- Use responsive images and explicit width/height to reduce layout shifts.
- Lazy-load below-the-fold images; do not lazy-load the main hero image if it is the LCP element.
- Target WCAG 2.2 AA and Lighthouse mobile performance 90+ where practical.
- Do not sacrifice accuracy, privacy or accessibility to chase a score.
- Fix broken links, console errors, PHP warnings and layout overflow before release.

## 9. Change-control rules

- Changes to clinic name, branch, address, phone, doctor qualification, registration number, hours, treatment list or fees require owner confirmation.
- Changes to legal/ethics-sensitive content require a new review.
- Database schema changes require a migration and rollback plan.
- New external integrations require a security and privacy review.
- Scope increases must update `PRD.md`, `ARCHITECTURE.md`, `DATABASE.md` and `TASKS.md` where relevant.

## 10. Definition of done

A task is not done merely because it looks correct in one browser. It is done when it is implemented, tested at relevant breakpoints, accessible, secure, consistent with verified content, documented, reviewed and ready for the approved deployment path.
