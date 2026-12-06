# Requirements Document

## Introduction

This specification covers a comprehensive update to the existing digital archival integrity platform, transitioning from the "UNI-ARCHIVE" brand to "MITHAQ (مِيثاق)" while adding functional improvements. The platform provides SHA-256 document hashing, version control, integrity verification, audit trails, PDF reports, and a blockchain adapter stub for future Hyperledger Fabric integration. The rebranding touches every layer: backend Python code (FastAPI app, configs, models, services, middleware), frontend React/TypeScript code (components, pages, stores, configs), SQL schemas, documentation, and environment files. Improvements include password change functionality, a user management UI, a user profile page, dashboard enhancements, and search/filter improvements — all while preserving the existing architecture (FastAPI + SQLAlchemy + JWT + SHA-256 + React + Zustand + Tailwind).

## Glossary

- **MITHAQ**: The new brand name for the platform (Arabic: مِيثاق, meaning "covenant" or "pact"). Replaces all occurrences of "UNI-ARCHIVE".
- **Platform**: The MITHAQ digital archival integrity and verification system.
- **Backend**: FastAPI (Python) application with SQLAlchemy ORM, JWT authentication, bcrypt password hashing, SHA-256 hash engine, blockchain adapter, and PDF report generation.
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + Zustand (auth store) + React Router + Axios + React Query.
- **HashEngine**: The SHA-256 streaming hash computation engine in `core/hash_engine.py`.
- **BlockchainAdapter**: The pluggable blockchain layer (`core/blockchain_adapter.py`) currently using `LocalLedgerAdapter` (local stub) with a factory for future Hyperledger Fabric integration.
- **AuditService**: The service that records all document-related events (registration, version creation, verification, blockchain errors) in the `audit_events` table.
- **ReportService**: The service that generates PDF audit reports using ReportLab.
- **AuthStore**: The Zustand store managing frontend authentication state via localStorage.
- **UserRole**: One of three roles: Administrator, Archivist, Verifier — defined in the `User` model.
- **LedgerStatus**: The status of a document version's blockchain registration: PENDING, CONFIRMED, or FAILED.
- **VerificationResult**: The outcome of an integrity check: MATCH, MISMATCH, NOT_FOUND, or LEDGER_UNAVAILABLE.

## Requirements

### Requirement 1: Backend Brand Rebranding

**User Story:** As a developer, I want all backend code to use the MITHAQ brand name instead of UNI-ARCHIVE, so that the API, logs, PDF reports, and database references reflect the new identity.

#### Acceptance Criteria

1. THE Backend SHALL set the FastAPI app title to "MITHAQ" and the description to "Digital Archival Integrity & Verification Platform"
2. THE Backend SHALL use "mithaq" as the logger name in `main.py` and `logging_middleware.py` instead of "uni_archive"
3. WHEN the root endpoint `/` is called, THE Backend SHALL return a JSON object with `"name": "MITHAQ"`
4. THE Backend SHALL set the default `SEED_ADMIN_EMAIL` to `admin@mithaq.dz` in `config.py`
5. THE Backend SHALL set the default `DATABASE_URL` to `sqlite:///./mithaq.db` in `config.py`
6. WHEN the lifespan startup log fires, THE Backend SHALL log "MITHAQ يبدأ" and "MITHAQ يتوقف" on shutdown
7. THE ReportService SHALL use "MITHAQ" as the title in the generated PDF report header
8. THE Backend SHALL update the SQL schema file header comment to reference "MITHAQ" instead of "UNI-ARCHIVE"

### Requirement 2: Frontend Brand Rebranding

**User Story:** As a user, I want the entire frontend to display the MITHAQ brand name and logo, so that the application's visual identity is consistent with the new brand.

#### Acceptance Criteria

1. THE Frontend SHALL set the `package.json` name to "mithaq-frontend"
2. THE Frontend SHALL set the HTML page title to "MITHAQ" in `index.html`
3. THE Frontend SHALL display "MITHAQ" as the brand text in the Sidebar, Navbar, LandingPage navbar, LandingPage footer, and LoginPage heading
4. THE Frontend SHALL update the Logo component's `aria-label` to "شعار مِيثاق"
5. THE Frontend SHALL update all Arabic text references from "UNI-ARCHIVE" to "مِيثاق" or "MITHAQ" as appropriate in the LandingPage comparison table, feature section headers, and "why choose" section
6. THE Frontend SHALL update the AdminPage system version display from "UNI-ARCHIVE v1.0.0" to "MITHAQ v1.0.0"
7. THE Frontend SHALL update the LoginPage placeholder and demo credentials display from `admin@uni-archive.dz` to `admin@mithaq.dz`
8. THE Frontend SHALL update the Tailwind config comment from "UNI-ARCHIVE" to "MITHAQ"

### Requirement 3: Logo Replacement

**User Story:** As a user, I want to see the new MITHAQ logo throughout the application, so that the visual identity matches the rebrand.

#### Acceptance Criteria

1. THE Logo component SHALL render an SVG that visually represents the MITHAQ brand identity
2. THE Logo component SHALL maintain the existing interface: `size`, `className`, and `variant` (`light` | `dark`) props
3. THE Logo component SHALL set the `aria-label` attribute to "شعار مِيثاق"
4. WHEN the `variant` prop is `"dark"`, THE Logo component SHALL use adjusted fills appropriate for dark backgrounds
5. THE Logo component SHALL be used in the Sidebar, Navbar, LandingPage (navbar and footer), and LoginPage without interface changes

### Requirement 4: localStorage Key Migration

**User Story:** As a returning user, I want my existing authentication session to persist after the rebrand, so that I do not need to log in again unnecessarily.

#### Acceptance Criteria

1. THE AuthStore SHALL use `mithaq_token`, `mithaq_user_id`, `mithaq_full_name`, and `mithaq_role` as localStorage keys
2. WHEN the application loads, THE AuthStore SHALL check for legacy `uni_archive_*` keys in localStorage and migrate them to `mithaq_*` equivalents if present
3. WHEN the AuthStore migrates legacy keys, THE AuthStore SHALL remove the old `uni_archive_*` keys from localStorage after copying values to `mithaq_*` keys
4. THE API client SHALL read the JWT token from `mithaq_token` in localStorage for the Authorization header
5. WHEN a 401 response is received, THE API client SHALL remove `mithaq_token` and `mithaq_user` from localStorage and redirect to `/login`
6. THE AuthStore `login` method SHALL store data using `mithaq_*` keys
7. THE AuthStore `logout` method SHALL remove `mithaq_*` keys from localStorage

### Requirement 5: Documentation and Configuration Update

**User Story:** As a developer setting up the project, I want all documentation and configuration files to reflect the MITHAQ brand, so that there is no confusion about the project identity.

#### Acceptance Criteria

1. THE README.md SHALL use "MITHAQ" as the main heading and project title
2. THE README.md SHALL update the seed admin email reference from `admin@uni-archive.dz` to `admin@mithaq.dz`
3. THE README.md SHALL update the project directory name reference from `uni-archive/` to `mithaq/`
4. THE `.env.example` SHALL update the header comment, database URL, and seed admin email to MITHAQ branding
5. THE Supabase edge function SHALL use `admin@mithaq.dz` as the seed admin email
6. THE Supabase seed SQL SHALL reference `admin@mithaq.dz` as the seed admin email
7. THE frontend `package-lock.json` SHALL update the package name to `mithaq-frontend`

### Requirement 6: Password Change Functionality

**User Story:** As a logged-in user, I want to change my password from within the application, so that I can maintain account security without relying on API-only access.

#### Acceptance Criteria

1. WHEN a POST request is sent to `/api/auth/change-password` with `current_password` and `new_password`, THE Backend SHALL verify the current password against the stored hash
2. IF the current password does not match, THEN THE Backend SHALL return a 401 error with message "كلمة المرور الحالية غير صحيحة."
3. WHEN the current password is verified, THE Backend SHALL hash the new password with bcrypt and update the user record
4. WHEN the new password is saved, THE Backend SHALL create an audit event of type `PASSWORD_CHANGED` for the user
5. THE Backend SHALL require JWT authentication for the change-password endpoint
6. WHEN the password is successfully changed, THE Backend SHALL return a 200 response with message "تم تغيير كلمة المرور بنجاح."
7. THE Frontend SHALL provide a password change form accessible from the user profile or admin settings
8. WHEN the frontend receives a 200 response from change-password, THE Frontend SHALL display a success message
9. IF the frontend receives a 401 from change-password, THEN THE Frontend SHALL display "كلمة المرور الحالية غير صحيحة."

### Requirement 7: User Management UI and API

**User Story:** As an Administrator, I want to manage users through a graphical interface, so that I can create, activate, deactivate, and change roles without using API tools directly.

#### Acceptance Criteria

1. WHEN a GET request is sent to `/api/admin/users`, THE Backend SHALL return a paginated list of all users with id, full_name, email, role, is_active, and created_at
2. WHEN a POST request is sent to `/api/admin/users` with `full_name`, `email`, `password`, and `role`, THE Backend SHALL create a new user with a bcrypt-hashed password and return the user record with a 201 status
3. IF the email already exists, THEN THE Backend SHALL return a 409 error with message "البريد الإلكتروني مستخدم بالفعل."
4. WHEN a PATCH request is sent to `/api/admin/users/{user_id}` with `is_active` or `role`, THE Backend SHALL update the specified fields and return the updated user record
5. THE Backend SHALL require Administrator role for all `/api/admin/users` endpoints
6. THE Frontend SHALL render a user management table in the AdminPage showing all users with their name, email, role, and active status
7. THE Frontend SHALL provide a "create user" form with fields for full name, email, password, and role
8. THE Frontend SHALL provide toggle controls to activate/deactivate users and change roles inline
9. WHEN a user is deactivated, THE Frontend SHALL update the table to reflect the change without requiring a full page reload
10. THE Frontend SHALL restrict access to the user management section to Administrator role only

### Requirement 8: User Profile Page

**User Story:** As a logged-in user, I want to view my profile information, so that I can see my account details and change my password.

#### Acceptance Criteria

1. THE Frontend SHALL add a `/profile` route accessible to all authenticated users
2. THE ProfilePage SHALL display the current user's full name, email, role (with Arabic label), and member-since date
3. THE ProfilePage SHALL include the password change form from Requirement 6
4. WHEN the user navigates to `/profile`, THE ProfilePage SHALL read user data from the AuthStore and display it
5. THE Sidebar SHALL include a navigation link to the profile page for all authenticated users

### Requirement 9: Dashboard Enhancements

**User Story:** As an authenticated user, I want to see richer dashboard statistics, so that I can understand document and verification trends at a glance.

#### Acceptance Criteria

1. THE Dashboard SHALL display summary cards for total documents, total versions, total verifications, and match/mismatch counts
2. THE Dashboard SHALL display a department breakdown showing document counts per department
3. THE Dashboard SHALL display a document type breakdown showing counts per type
4. THE Dashboard SHALL display the 5 most recent documents and 5 most recent audit events in list form
5. WHEN the dashboard data is loading, THE Dashboard SHALL display loading spinners for each section
6. THE Dashboard SHALL be accessible to all authenticated users

### Requirement 10: Search and Filter Improvements

**User Story:** As an authenticated user searching for documents, I want to select departments and document types from dropdown menus populated with actual data, so that I can filter more efficiently than with free-text input.

#### Acceptance Criteria

1. WHEN a GET request is sent to `/api/documents/filters`, THE Backend SHALL return distinct document types and departments available in the database
2. THE Frontend SHALL replace the free-text document type input with a dropdown populated from the filters API
3. THE Frontend SHALL replace the free-text department input with a dropdown populated from the filters API
4. WHEN the filters API returns no departments or types, THE Frontend SHALL display empty dropdowns without errors
5. THE Backend SHALL require JWT authentication for the filters endpoint

### Requirement 11: No Residual Old Brand References

**User Story:** As a developer, I want the entire codebase to be free of old UNI-ARCHIVE references, so that the rebranding is complete and consistent.

#### Acceptance Criteria

1. WHEN a case-insensitive search for "uni-archive" is performed across the entire codebase excluding `node_modules/` and `.git/`, THE codebase SHALL return zero matches in source code files
2. WHEN a case-insensitive search for "uni_archive" is performed across the entire codebase excluding `node_modules/` and `.git/`, THE codebase SHALL return zero matches in source code files
3. WHEN a search for "UNI-ARCHIVE" is performed across the entire codebase excluding `node_modules/` and `.git/`, THE codebase SHALL return zero matches in all files except the migration logic in AuthStore (which references old keys for migration purposes) and this requirements document
4. THE migration logic in AuthStore SHALL reference `uni_archive_token`, `uni_archive_user_id`, `uni_archive_full_name`, and `uni_archive_role` only within the migration function, not in any other context
