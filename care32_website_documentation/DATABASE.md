# CARE 32 Website — Database Design

**Default decision:** The first release should work without a database. Use reviewed PHP configuration/content files for clinic information. Add MySQL only if the owner approves a specific requirement such as callback requests or content management.

This database is for the public website only. It is not an electronic dental-record system.

## 1. Database principles

- MySQL 8+ with `utf8mb4` character set and InnoDB.
- Use UTC for timestamps; display dates/times in `Asia/Kolkata`.
- Use prepared statements for all queries.
- Use foreign keys, unique constraints and indexes.
- Use least-privilege database credentials.
- Never store dental history, diagnosis, prescriptions, X-rays or clinical records here.
- Do not create tables “for future use” without a product requirement.
- Do not put secrets in migration files.

## 2. Phase 1 data model

If the content remains static, none of these tables is required. The following schema is the recommended path if the clinic wants content managed from a database later.

### Entity relationship diagram

```mermaid
erDiagram
    BRANCHES ||--o{ BRANCH_HOURS : has
    BRANCHES ||--o{ CLINICIAN_BRANCHES : assigns
    CLINICIANS ||--o{ CLINICIAN_BRANCHES : works_at
    BRANCHES ||--o{ BRANCH_SERVICES : offers
    SERVICES ||--o{ BRANCH_SERVICES : available_at
    BRANCHES ||--o{ CALLBACK_REQUESTS : receives

    BRANCHES {
      bigint id PK
      varchar slug UK
      varchar name
      varchar address
      varchar phone
      varchar status
    }
    BRANCH_HOURS {
      bigint id PK
      bigint branch_id FK
      tinyint day_of_week
      time opens_at
      time closes_at
      boolean is_closed
    }
    CLINICIANS {
      bigint id PK
      varchar full_name
      varchar qualification
      varchar registration_number
      varchar status
    }
    CLINICIAN_BRANCHES {
      bigint clinician_id FK
      bigint branch_id FK
      varchar availability_note
    }
    SERVICES {
      bigint id PK
      varchar slug UK
      varchar title
      text description
      varchar status
    }
    BRANCH_SERVICES {
      bigint branch_id FK
      bigint service_id FK
      varchar fee_display
      boolean is_available
    }
    CALLBACK_REQUESTS {
      bigint id PK
      bigint branch_id FK
      varchar visitor_name
      varchar phone_encrypted
      varchar preferred_window
      datetime consent_at
      varchar privacy_notice_version
      varchar status
      datetime created_at
    }
```

## 3. Table specifications

### `branches`

Stores branch-specific public identity.

| Column | Type | Rules |
|---|---|---|
| `id` | BIGINT UNSIGNED | Primary key |
| `slug` | VARCHAR(80) | Unique, URL-safe |
| `name` | VARCHAR(160) | Required, owner-approved |
| `address_line_1` | VARCHAR(190) | Required |
| `address_line_2` | VARCHAR(190) | Nullable |
| `locality` | VARCHAR(120) | Required |
| `city` | VARCHAR(100) | Required |
| `state` | VARCHAR(100) | Required |
| `postal_code` | VARCHAR(12) | Required, validated |
| `country_code` | CHAR(2) | Default `IN` |
| `primary_phone` | VARCHAR(20) | E.164 format preferred |
| `secondary_phone` | VARCHAR(20) | Nullable; verify branch association |
| `map_url` | VARCHAR(500) | Owner-verified URL |
| `status` | ENUM('draft','published','archived') | Default `draft` |
| `created_at` / `updated_at` | DATETIME | UTC |

### `branch_hours`

Store multiple sessions per day as separate rows. Do not force a single open/close window if a branch has morning and evening sessions.

| Column | Type | Rules |
|---|---|---|
| `id` | BIGINT UNSIGNED | Primary key |
| `branch_id` | BIGINT UNSIGNED | Foreign key |
| `day_of_week` | TINYINT UNSIGNED | 0=Sunday through 6=Saturday |
| `session_label` | VARCHAR(40) | e.g. Morning / Evening |
| `opens_at` / `closes_at` | TIME | Nullable when closed |
| `is_closed` | BOOLEAN | Default false |
| `valid_from` / `valid_until` | DATE | Optional schedule history |

Holiday and temporary closure messaging should be maintained separately from normal weekly hours. Do not assume the signboard schedule is current.

### `clinicians`

| Column | Type | Rules |
|---|---|---|
| `id` | BIGINT UNSIGNED | Primary key |
| `full_name` | VARCHAR(160) | Exact spelling confirmed by clinician |
| `qualification` | VARCHAR(190) | Verified, exact wording |
| `registration_authority` | VARCHAR(160) | Nullable until confirmed |
| `registration_number` | VARCHAR(100) | Required before public practitioner profile is published |
| `professional_title` | VARCHAR(100) | Do not infer specialist title |
| `bio_factual` | TEXT | Owner/clinician-approved, non-promotional |
| `status` | ENUM('draft','published','inactive') | Default `draft` |

### `clinician_branches`

Join table for clinicians who work at multiple locations. Include branch-specific availability in a separate schedule table if detailed recurring availability is needed.

| Column | Type | Rules |
|---|---|---|
| `clinician_id` | BIGINT UNSIGNED | Foreign key |
| `branch_id` | BIGINT UNSIGNED | Foreign key |
| `availability_note` | VARCHAR(190) | Verified, non-promotional |
| Primary key | (`clinician_id`, `branch_id`) | Composite |

### `services`

| Column | Type | Rules |
|---|---|---|
| `id` | BIGINT UNSIGNED | Primary key |
| `slug` | VARCHAR(100) | Unique |
| `title` | VARCHAR(160) | Owner-approved |
| `short_description` | VARCHAR(500) | Factual, plain language |
| `description` | TEXT | Clinician-approved educational content |
| `status` | ENUM('draft','published','archived') | Default `draft` |

### `branch_services`

| Column | Type | Rules |
|---|---|---|
| `branch_id` | BIGINT UNSIGNED | Foreign key |
| `service_id` | BIGINT UNSIGNED | Foreign key |
| `is_available` | BOOLEAN | Must be owner-confirmed |
| `fee_display` | VARCHAR(190) | Optional; factual and current |
| `fee_last_verified_at` | DATETIME | Nullable |
| Primary key | (`branch_id`, `service_id`) | Composite |

Do not display a treatment fee that has not been confirmed by the clinic. If a fee varies by case, explain that clearly and avoid presenting a misleading fixed price.

## 4. Optional callback-request table

Create this table only after the callback form is approved. Do not call the row an appointment: it is an enquiry for a return call.

| Column | Type | Rules |
|---|---|---|
| `id` | BIGINT UNSIGNED | Primary key |
| `branch_id` | BIGINT UNSIGNED | Foreign key |
| `visitor_name` | VARCHAR(120) | Required, bounded length |
| `phone_encrypted` | VARBINARY(512) | Encrypt at application layer; never log plaintext |
| `preferred_window` | VARCHAR(80) | Optional, controlled values preferred |
| `consent_at` | DATETIME | Required if consent is the chosen legal basis |
| `privacy_notice_version` | VARCHAR(40) | Required |
| `status` | ENUM('new','contacted','closed','deleted') | Default `new` |
| `created_at` | DATETIME | UTC |
| `deleted_at` | DATETIME | Nullable |

**Do not add:** symptoms, diagnosis, medical history, medication list, dental image, radiograph, report upload, free-form health message or date of birth.

The clinic must define and approve the retention period and deletion workflow before this table is enabled. Do not assume a retention period in code. Do not use this website database to preserve a clinical record.

## 5. Optional admin access

An admin panel is not part of the default Phase 1 scope. If approved later:

- Use an `admin_users` table with unique email, password hash, role and status.
- Hash passwords with PHP `password_hash()` using Argon2id where available, otherwise a supported strong default.
- Require MFA where practical.
- Use individual accounts, not shared passwords.
- Record security-relevant admin actions without copying sensitive personal data into the audit trail.
- Apply CSRF protection and session rotation.
- Restrict branch editing by role if multiple branches are introduced.

## 6. Indexes and constraints

- Unique index on `branches.slug`.
- Unique index on `services.slug`.
- Index `branch_hours(branch_id, day_of_week)`.
- Index `clinician_branches(branch_id)`.
- Index `branch_services(branch_id, is_available)`.
- Index callback requests by `(branch_id, status, created_at)` if that feature is enabled.
- Foreign keys must use deliberate `ON DELETE` behaviour. Prefer archival or soft deletion for published content rather than cascading deletes.

## 7. Migration and backup rules

- Every schema change must have a versioned migration.
- Do not modify a migration already applied to production; write a new migration.
- Test migrations on staging and test rollback/restore.
- Encrypt database backups at rest and restrict access.
- Keep backups outside the public web root.
- Test a restore before relying on a backup.
- Never commit database dumps or real contact-request data to Git.

## 8. Data minimisation and privacy

- Default to no database and no personal-data form.
- If a callback request is implemented, show the privacy notice before submission and collect only data needed for a callback.
- Provide a documented access and deletion process for the clinic.
- Do not send personal information to analytics or URL query parameters.
- Review all database and hosting vendors before transferring visitor data.

## 9. Future expansion — not Phase 1

A multi-branch content manager may be added if the clinic needs it. A true patient-management or dental-record platform must be designed as a separate product with its own clinical workflows, security model, permissions, audit records, backups, retention rules and regulatory review. It must not be bolted onto this marketing website.
