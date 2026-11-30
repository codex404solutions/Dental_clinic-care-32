# CARE 32 Website — Technical Architecture

**Status:** Proposed implementation architecture  
**Primary constraint:** Lightweight, SEO-first website compatible with shared hosting.

## 1. Architecture decision

Use a **server-rendered PHP website** with semantic HTML, custom CSS and small vanilla-JavaScript modules.

- PHP 8.2+ (or the newest stable version supported by the chosen host).
- MySQL 8+ only if editable content or an approved callback-request workflow genuinely needs persistence.
- HTML5, modern CSS and ES modules.
- Build-time asset optimisation may use Vite or a simple npm build. The deployed website must not require a Node.js process to serve pages.
- Composer for PHP dependencies only when a dependency is justified.

This is a small public-information website. A full SPA, microservices architecture, Kubernetes, Redis, message queues or a complex admin panel would add cost and operational risk without a Phase 1 benefit.

## 2. High-level system

```mermaid
flowchart TD
    U[Patient / visitor] --> B[Browser]
    B --> H[HTTPS web host]
    H --> P[PHP page and template layer]
    P --> C[Approved clinic content]
    P --> A[Static CSS, JS and image assets]
    P -->|Optional, owner-approved callback request| V[Validation and privacy controls]
    V --> D[(MySQL database)]
    V --> N[Clinic notification channel]
    B --> M[External map directions]
    B --> T[Telephone dialler]
```

The default launch should be possible without a database: clinic information can live in reviewed configuration/content files. The optional database is added only if the clinic chooses an approved callback form or an owner-managed content workflow.

## 3. Application layers

### Presentation layer

- PHP templates render complete pages on the server.
- Shared layout components: header, primary navigation, footer, breadcrumbs, language selector, branch contact block and call-to-action links.
- Reusable content components: treatment card, clinician fact card, hours table, patient-information section and branch card.
- JavaScript is progressive enhancement, not a requirement for basic navigation or contact links.

### Content layer

Keep verified facts in one controlled source of truth. Do not duplicate phone numbers and hours in multiple templates.

Suggested content modules:

- `clinic_profile`: public clinic name, tagline and general introduction.
- `branches`: branch slug, address, primary phone, hours and map destination.
- `clinicians`: name, verified qualification, registration number, role and availability.
- `services`: approved service name, factual description, availability and fee-display status.
- `patient_information`: fee schedule, patient rights, grievance process and policy links.
- `translations`: English and Bengali strings/content.

If static configuration is used, validate the configuration and keep it out of the public asset directory. If MySQL is used, render the same approved content model through repositories.

### Business logic layer

- Format phone links and opening-hour displays.
- Select the branch currently being viewed.
- Resolve language and page metadata.
- Validate and process an optional callback request.
- Apply rate limiting and spam controls to any public form.

Do not add diagnosis, treatment recommendation, patient-record or clinical-workflow logic.

### Persistence layer (optional)

Use MySQL only for records the clinic has specifically approved to store. See `DATABASE.md`.

Do not store dental records or medical history in the marketing website database. Patient records belong in a separately designed, access-controlled clinical system subject to the clinic's professional and legal duties.

## 4. Recommended directory structure

```text
care32-website/
├── app/
│   ├── Config/
│   │   ├── app.php
│   │   └── database.php
│   ├── Controllers/
│   │   ├── PageController.php
│   │   └── ContactController.php          # only if form is approved
│   ├── Content/
│   │   ├── clinic.php
│   │   ├── branches.php
│   │   ├── clinicians.php
│   │   ├── services.php
│   │   └── translations/
│   ├── Helpers/
│   ├── Middleware/
│   ├── Repositories/                       # only if MySQL is enabled
│   ├── Services/
│   └── Views/
│       ├── layouts/
│       ├── components/
│       └── pages/
├── database/
│   └── migrations/
├── public/
│   ├── index.php
│   ├── .htaccess
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   ├── images/
│   │   └── fonts/
│   ├── robots.txt
│   └── sitemap.xml
├── storage/
│   └── logs/
├── tests/
├── .env.example
├── .gitignore
├── composer.json
├── package.json                         # only if an asset build is used
└── README.md
```

If the hosting provider does not allow a custom document root, deploy only the contents of `public/` into `public_html/`. Keep private application code, environment files, database dumps and logs outside the public web root wherever the host allows. If it does not, configure explicit web-server denial rules and verify them with direct URL tests.

## 5. Routing and page map

Recommended clean URLs:

```text
/                         Home
/about/                   About the clinic
/treatments/               Confirmed services index
/treatments/{service}/     Approved treatment information
/doctors/                  Practitioner information
/patient-information/      Fees, patient rights and related information
/contact/                  Branch details and directions
/privacy/                  Privacy notice
/disclaimer/                Website disclaimer
```

If Bengali pages are required as separate indexable URLs, use a consistent prefix such as `/bn/` and provide correct `hreflang` tags. If Bengali is initially implemented as an on-page language switch, keep page URLs and canonical metadata consistent.

## 6. Multi-branch model

The first release is for the Chingrighata branch. The code and content model should still use a branch ID/slug so future branches do not require a redesign.

Every branch owns its own:

- Full address and map destination.
- Primary and secondary phone numbers.
- Opening hours and holiday schedule.
- Clinician availability.
- Service availability and fee list.
- Photos and location-specific SEO metadata.

**Never use the Narkeldanga address, phone, hours or public reviews on the Chingrighata page unless the owner explicitly confirms the relationship and approves each field.**

## 7. Optional callback request flow

This is disabled by default and needs clinic approval.

1. Visitor opens Contact page and chooses the callback option.
2. Page shows a clear privacy notice explaining the exact data requested and purpose.
3. Visitor enters name, phone, preferred callback window and branch.
4. Server validates fields, verifies CSRF token and rate limit, and rejects suspicious requests.
5. Server stores the minimum request data in MySQL, if storage is approved.
6. Clinic receives a notification that does not include unnecessary personal details.
7. Staff contact the visitor and separately confirm whether an appointment is available.
8. The request is deleted or de-identified according to the clinic-approved retention schedule.

Do not add symptoms, treatment sought, medical history, diagnosis, date of birth, health documents or free-text medical notes. A callback request is not an appointment confirmation.

## 8. Integrations

### Telephone
Use `tel:+919051399960` only after the owner confirms the number belongs to the Chingrighata branch.

### Maps
Use an owner-verified Google Maps place/share URL. Do not guess latitude/longitude or rely on an unrelated similarly named location. Provide a plain-text address as a fallback.

### WhatsApp
Optional. Only add an official clinic-controlled number after confirmation. Do not prefill messages asking for symptoms, reports or patient photographs. Tell users not to send sensitive health information through an ordinary website contact channel.

### Analytics
No tracking by default. Add a privacy-minimising analytics tool only after owner approval and privacy review. Never send names, phone numbers or form contents to analytics.

### Email notifications
If the callback form is approved, use a clinic-controlled mailbox and authenticated SMTP/API credentials stored outside source control. Avoid putting personal data into subject lines or third-party analytics.

## 9. Deployment architecture

Target: Linux shared hosting with PHP and MySQL support, subject to confirmation of the actual hosting plan.

- Production domain: owner-confirmed `care32dentalclinic.net`.
- HTTPS certificate enabled before launch.
- Use a development branch for all implementation work.
- Deploy to a staging URL first.
- Production deployment requires explicit owner approval.
- Use an FTP/SFTP deployment workflow only with repository secrets; never put host, username or password in code.
- Exclude `.env`, database dumps, logs, tests and development dependencies from the public deployment package.
- Retain a known-good deployment archive and database backup before a production release.

## 10. Quality assurance and observability

- Automated syntax checks and PHP linting.
- Test every route and all internal links.
- Test `tel:` links, map links and language switcher.
- Validate HTML and structured data.
- Test form security only if a form is enabled.
- Test direct requests to `.env`, logs, backups and private application files to confirm they are not publicly readable.
- Run Lighthouse on representative mobile and desktop pages.
- Test keyboard navigation, focus indicators and screen-reader labels.
- Test at 320, 360, 390, 768, 1024 and 1440 px widths.
- Monitor uptime and expired TLS certificate status through the hosting provider or a privacy-safe monitoring service.

## 11. Architecture decisions

| Decision | Choice | Reason |
|---|---|---|
| Rendering | Server-side PHP | SEO, low complexity and shared-hosting compatibility |
| Frontend | HTML/CSS/vanilla JS | Fast, small and accessible |
| Database | Optional MySQL | Avoid collecting/storing data that the site does not need |
| Forms | Disabled by default | Contact by phone is sufficient for first launch; minimise personal-data processing |
| CMS | Not in Phase 1 | Avoid admin attack surface until editing needs are confirmed |
| Branch model | Branch-aware from day one | Prevent address/contact data mixing later |
| Deployment | Staging then approved production release | Protect the live site |

## 12. Open technical questions

- Which hosting plan and PHP version are available?
- Is the domain already controlled by the clinic owner?
- Is there an existing website repository or legacy site to preserve/replace?
- Is an admin panel actually needed, or can the developer update reviewed content files?
- Is a callback form required, and who will access the requests?
- Which email address should receive operational notifications, if any?
