# Implementation Plan: MITHAQ Rebrand

## Overview

Rebrand the digital archival integrity platform from "UNI-ARCHIVE" to "MITHAQ (مِيثاق)" across backend (Python/FastAPI), frontend (React/TypeScript), SQL schemas, Supabase edge functions, and documentation. Add four new feature areas: password change, user management UI, user profile page, dashboard enhancements, and search/filter dropdown improvements. No new dependencies are required — all features use existing libraries.

## Tasks

- [-] 1. Backend brand rebranding
  - [ ] 1.1 Update `main.py` — logger, app title, lifespan logs, root endpoint, CORS origin
    - Change `logging.getLogger("uni_archive")` → `logging.getLogger("mithaq")`
    - Change `FastAPI(title="UNI-ARCHIVE")` → `FastAPI(title="MITHAQ")`
    - Change lifespan startup log `"═══ UNI-ARCHIVE يبدأ ═══"` → `"═══ MITHAQ يبدأ ═══"`
    - Change lifespan shutdown log `"═══ UNI-ARCHIVE يتوقف ═══"` → `"═══ MITHAQ يتوقف ═══"`
    - Change root endpoint `"name": "UNI-ARCHIVE"` → `"name": "MITHAQ"`
    - Change CORS allow_origins `"https://uni-archive.pages.dev"` → `"https://mithaq.pages.dev"`
    - Update module docstring from "UNI-ARCHIVE" to "MITHAQ"
    - _Requirements: 1.1, 1.2, 1.3, 1.6_

  - [ ] 1.2 Update `config.py` — default database URL and seed admin email
    - Change `DATABASE_URL` default from `"sqlite:///./uni_archive.db"` → `"sqlite:///./mithaq.db"`
    - Change `SEED_ADMIN_EMAIL` default from `"admin@uni-archive.dz"` → `"admin@mithaq.dz"`
    - Update module docstring from "UNI-ARCHIVE" to "MITHAQ"
    - _Requirements: 1.4, 1.5_

  - [ ] 1.3 Update `logging_middleware.py` — logger name
    - Change `logging.getLogger("uni_archive")` → `logging.getLogger("mithaq")`
    - Update module docstring from "UNI-ARCHIVE" to "MITHAQ"
    - _Requirements: 1.2_

  - [ ] 1.4 Update `report_service.py` — PDF report header title
    - Change `Paragraph("UNI-ARCHIVE", title_style)` → `Paragraph("MITHAQ", title_style)`
    - Update module docstring from "UNI-ARCHIVE" to "MITHAQ"
    - _Requirements: 1.7_

  - [ ] 1.5 Update `supabase_schema.sql` — header comment and event_type_enum
    - Change header comment `-- supabase_schema.sql — UNI-ARCHIVE` → `-- supabase_schema.sql — MITHAQ`
    - Add `'PASSWORD_CHANGED'` to the `event_type_enum` enum definition
    - Change `audit_events.document_id` constraint from `NOT NULL` to nullable (remove `NOT NULL`)
    - _Requirements: 1.8_

  - [ ] 1.6 Update `supabase/functions/api/index.ts` — header comment, JWT secret, seed admin email
    - Change header comment `UNI-ARCHIVE` → `MITHAQ`
    - Change `JWT_SECRET` default from `"uni-archive-secret-key-2026"` → `"mithaq-secret-key-2026"`
    - Change seed admin email from `"admin@uni-archive.dz"` → `"admin@mithaq.dz"` (in `seedAdmin` function)
    - _Requirements: 5.5_

  - [ ] 1.7 Update `supabase/seed_admin.sql` — seed admin email
    - Change `'admin@uni-archive.dz'` → `'admin@mithaq.dz'` in the INSERT statement
    - _Requirements: 5.6_

- [ ] 2. Backend new feature: EventType and schema for password change
  - [ ] 2.1 Add `PASSWORD_CHANGED` to EventType in `models/audit_event.py`
    - Add `PASSWORD_CHANGED = "PASSWORD_CHANGED"` class attribute
    - Add `"PASSWORD_CHANGED"` to the `ALL` list
    - _Requirements: 6.4_

  - [ ] 2.2 Make `AuditEvent.document_id` nullable in `models/audit_event.py`
    - Change `Column(String(36), ForeignKey("documents.id"), nullable=False)` → `nullable=True`
    - This allows password change audit events that are not tied to a document
    - _Requirements: 6.4_

- [ ] 3. Backend new feature: password change endpoint
  - [ ] 3.1 Add `ChangePasswordRequest` schema to `schemas/auth.py`
    - Add `ChangePasswordRequest(BaseModel)` with `current_password: str` and `new_password: str`
    - Add `ChangePasswordResponse(BaseModel)` with `message: str`
    - _Requirements: 6.1_

  - [ ] 3.2 Implement `/api/auth/change-password` endpoint in `routers/auth.py`
    - Add `POST /change-password` route requiring `get_current_user` dependency
    - Verify current password with `verify_password()` → return 401 `"كلمة المرور الحالية غير صحيحة."` on mismatch
    - Hash new password with `hash_password()`, update user record, commit
    - Create audit event with `event_type=EventType.PASSWORD_CHANGED`, `document_id=None`, `actor_id=current_user.id`
    - Return 200 with `{"message": "تم تغيير كلمة المرور بنجاح."}`
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_

  - [ ]* 3.3 Write property test for password change verification
    - **Property 6: Password Change Verifies Current Password**
    - Test: incorrect current_password → 401 + hash unchanged
    - **Property 7: Password Change Updates Hash and Audits**
    - Test: correct current_password → hash updated + audit event created + 200
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.6_

  - [ ]* 3.4 Write integration test for change-password API
    - Test full POST `/api/auth/change-password` flow: auth required, correct/incorrect password, audit event created
    - _Requirements: 6.1, 6.2, 6.5, 6.6_

- [ ] 4. Backend new feature: user management CRUD API
  - [ ] 4.1 Create `schemas/admin.py` — Pydantic schemas for user management
    - `UserCreateRequest`: full_name (str, min 1, max 255), email (EmailStr), password (str, min 1), role (str)
    - `UserUpdateRequest`: is_active (Optional[bool]), role (Optional[str])
    - `UserResponse`: id, full_name, email, role, is_active, created_at
    - `UserListResponse`: items (List[UserResponse]), total, page, page_size
    - _Requirements: 7.1, 7.2, 7.4_

  - [ ] 4.2 Create `routers/admin.py` — user management router
    - `GET /api/admin/users` — paginated list (page, page_size params), returns UserListResponse, requires `require_admin`
    - `POST /api/admin/users` — create user: check email uniqueness (409 `"البريد الإلكتروني مستخدم بالفعل."`), hash password with bcrypt, create user, return 201 with UserResponse
    - `PATCH /api/admin/users/{user_id}` — update is_active and/or role, return updated UserResponse; 404 `"المستخدم غير موجود."` if not found
    - All endpoints require `require_admin` dependency (Administrator role)
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [ ] 4.3 Register admin router in `main.py`
    - Add `from app.routers import admin` to imports
    - Add `app.include_router(admin.router)` to router registration
    - _Requirements: 7.1_

  - [ ]* 4.4 Write property test for user creation
    - **Property 8: User Creation Rejects Duplicate Email**
    - Test: duplicate email → 409 + no new user created
    - **Property 9: User Creation Hashes Password**
    - Test: valid user → password hashed with bcrypt (not plain text) + returned without hash
    - **Property 10: User Update Modifies Specified Fields**
    - Test: PATCH with is_active/role → only specified fields updated
    - **Property 11: Admin Endpoints Require Administrator Role**
    - Test: non-Administrator → 403
    - _Requirements: 7.2, 7.3, 7.4, 7.5_

  - [ ]* 4.5 Write integration test for admin users API
    - Test full CRUD for `/api/admin/users`: list, create, update, 403 for non-admin
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

- [ ] 5. Backend new feature: filters endpoint
  - [ ] 5.1 Add `FiltersResponse` schema to `schemas/document.py`
    - `FiltersResponse(BaseModel)` with `document_types: List[str]` and `departments: List[str]`
    - _Requirements: 10.1_

  - [ ] 5.2 Implement `GET /api/documents/filters` endpoint in `routers/documents.py`
    - Query `DISTINCT document_type` from documents table
    - Query `DISTINCT department` from documents table
    - Return `{"document_types": [...], "departments": [...]}`
    - Require `get_current_user` dependency (JWT auth)
    - _Requirements: 10.1, 10.5_

  - [ ]* 5.3 Write property test for filters endpoint
    - **Property 12: Filters Return Distinct Values**
    - Test: for any document set, filters return distinct values with no duplicates
    - _Requirements: 10.1_

  - [ ]* 5.4 Write integration test for filters API
    - Test GET `/api/documents/filters`: auth required, returns distinct types/departments, handles empty database
    - _Requirements: 10.1, 10.5_

- [ ] 6. Backend new feature: dashboard stats enhancement
  - [ ] 6.1 Extend `GET /api/dashboard/stats` in `routers/dashboard.py` with department and type breakdowns
    - Query `documents` grouped by `department` with counts → `documents_by_department: [{"department": str, "count": int}]`
    - Query `documents` grouped by `document_type` with counts → `documents_by_type: [{"document_type": str, "count": int}]`
    - Add both fields to the existing stats response dictionary
    - _Requirements: 9.2, 9.3_

- [ ] 7. Checkpoint — backend changes complete
  - Ensure all backend tests pass, ask the user if questions arise.

- [ ] 8. Frontend brand rebranding — core files
  - [ ] 8.1 Update `frontend/package.json` — package name
    - Change `"name": "uni-archive-frontend"` → `"name": "mithaq-frontend"`
    - _Requirements: 2.1, 5.7_

  - [ ] 8.2 Update `frontend/index.html` — page title
    - Change `<title>UNI-ARCHIVE</title>` → `<title>MITHAQ</title>`
    - _Requirements: 2.2_

  - [ ] 8.3 Update `frontend/tailwind.config.ts` — brand comment
    - Change comment `ألوان الهوية البصرية الرسمية لـ UNI-ARCHIVE` → `ألوان الهوية البصرية الرسمية لـ MITHAQ`
    - _Requirements: 2.8_

- [ ] 9. Frontend brand rebranding — Logo component
  - [ ] 9.1 Update `Logo.tsx` — new SVG, aria-label, and docstring
    - Replace SVG paths with new MITHAQ brand identity (covenant/seal motif) while keeping same color palette (Navy #123B56, Teal #0F807B, Gold #D9A83E)
    - Keep the same interface: `size`, `className`, `variant` (`light` | `dark`) props
    - Change `aria-label="شعار UNI-ARCHIVE"` → `aria-label="شعار مِيثاق"`
    - Update JSDoc comment from "UNI-ARCHIVE" to "MITHAQ"
    - Maintain dark variant fill adjustment logic for dark backgrounds
    - _Requirements: 2.4, 3.1, 3.2, 3.3, 3.4_

  - [ ]* 9.2 Write unit test for Logo component
    - Test: renders with correct props, aria-label is "شعار مِيثاق", variant prop affects colors
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 10. Frontend brand rebranding — brand text in layout and pages
  - [ ] 10.1 Update `Sidebar.tsx` — brand text
    - Change `<p>UNI-ARCHIVE</p>` → `<p>MITHAQ</p>`
    - _Requirements: 2.3_

  - [ ] 10.2 Update `Navbar.tsx` — brand text
    - Change `<h1>UNI-ARCHIVE</h1>` → `<h1>MITHAQ</h1>`
    - _Requirements: 2.3_

  - [ ] 10.3 Update `LoginPage.tsx` — heading, placeholder, and demo credentials
    - Change `<h1>UNI-ARCHIVE</h1>` → `<h1>MITHAQ</h1>`
    - Change `placeholder="admin@uni-archive.dz"` → `placeholder="admin@mithaq.dz"`
    - Change demo credentials `<p>admin@uni-archive.dz</p>` → `<p>admin@mithaq.dz</p>`
    - _Requirements: 2.3, 2.7_

  - [ ] 10.4 Update `AdminPage.tsx` — system version display
    - Change `'UNI-ARCHIVE v1.0.0'` → `'MITHAQ v1.0.0'`
    - _Requirements: 2.6_

  - [ ] 10.5 Update `LandingPage.tsx` — all brand text references
    - Change navbar brand text `UNI-ARCHIVE` → `MITHAQ` (line ~211)
    - Change section comment `لماذا UNI-ARCHIVE` → `لماذا MITHAQ` (line ~429, ~433)
    - Change comparison table header `✅ UNI-ARCHIVE` → `✅ MITHAQ` (line ~675)
    - Change comparison text `UNI-ARCHIVE صُمِّم خصيصًا` → `MITHAQ صُمِّم خصيصًا` (line ~659)
    - Change footer brand text `UNI-ARCHIVE` → `MITHAQ` (line ~806, ~840)
    - _Requirements: 2.3, 2.5_

- [ ] 11. Frontend localStorage key migration
  - [ ] 11.1 Update `authStore.ts` — new keys, migration function, login/logout
    - Define `KEYS` constant with `mithaq_token`, `mithaq_user_id`, `mithaq_full_name`, `mithaq_role`
    - Define `LEGACY_KEYS` constant with `uni_archive_token`, `uni_archive_user_id`, `uni_archive_full_name`, `uni_archive_role` (used ONLY in migration)
    - Implement `migrateLegacyKeys()`: for each legacy key, if value exists in localStorage, copy to new key and remove old key
    - Call `migrateLegacyKeys()` at store initialization (before reading `mithaq_*` keys)
    - Change store initialization to read from `mithaq_*` keys instead of `uni_archive_*`
    - Change `login()` to store using `mithaq_*` keys
    - Change `logout()` to remove `mithaq_*` keys
    - _Requirements: 4.1, 4.2, 4.3, 4.6, 4.7_

  - [ ] 11.2 Update `api/client.ts` — token key for auth header and 401 handler
    - Change request interceptor: `localStorage.getItem('uni_archive_token')` → `localStorage.getItem('mithaq_token')`
    - Change 401 interceptor: `localStorage.removeItem('uni_archive_token')` → `localStorage.removeItem('mithaq_token')`
    - Change 401 interceptor: `localStorage.removeItem('uni_archive_user')` → `localStorage.removeItem('mithaq_user')`
    - _Requirements: 4.4, 4.5_

  - [ ]* 11.3 Write property test for localStorage key migration
    - **Property 1: localStorage Key Migration Preserves Values**
    - Test: legacy `uni_archive_*` keys → `mithaq_*` keys contain same values, old keys removed
    - **Property 14: Migration References Old Keys Only in Migration Function**
    - Test: `uni_archive_*` references only in migration function, not in login/logout/init
    - _Requirements: 4.2, 4.3, 11.4_

  - [ ]* 11.4 Write property test for API client token usage
    - **Property 2: API Client Uses Mithaq Token**
    - Test: Authorization header uses `mithaq_token` value, never `uni_archive_token`
    - **Property 3: 401 Response Clears Mithaq Keys**
    - Test: 401 response removes `mithaq_token` and `mithaq_user`, redirects to `/login`
    - **Property 4: Login Stores Under Mithaq Keys**
    - Test: login persists data using `mithaq_*` prefixed keys
    - **Property 5: Logout Removes Mithaq Keys**
    - Test: logout removes all `mithaq_*` keys and sets `isAuthenticated` to false
    - _Requirements: 4.1, 4.4, 4.5, 4.6, 4.7_

- [ ] 12. Frontend new feature: TypeScript types
  - [ ] 12.1 Add new types to `frontend/src/types/index.ts`
    - Add `UserManagementItem` interface: id, full_name, email, role, is_active, created_at
    - Add `UserListResponse` interface: items, total, page, page_size
    - Add `UserCreatePayload` interface: full_name, email, password, role
    - Add `UserUpdatePayload` interface: is_active?, role?
    - Add `FiltersResponse` interface: document_types (string[]), departments (string[])
    - Add `documents_by_department` and `documents_by_type` fields to `DashboardStats` interface
    - Add `ChangePasswordPayload` interface: current_password, new_password
    - _Requirements: 6.7, 7.6, 7.7, 8.2, 9.2, 9.3, 10.2, 10.3_

- [ ] 13. Frontend new feature: ChangePasswordForm component
  - [ ] 13.1 Create `components/features/ChangePasswordForm.tsx`
    - Form fields: currentPassword, newPassword with show/hide toggle
    - State: loading, error, success
    - POST to `/api/auth/change-password` via apiClient
    - On 200: display green success box `"تم تغيير كلمة المرور بنجاح."`
    - On 401: display red error box `"كلمة المرور الحالية غير صحيحة."`
    - On network error: display `"حدث خطأ أثناء الاتصال بالخادم. حاول مجدداً."`
    - _Requirements: 6.7, 6.8, 6.9_

  - [ ]* 13.2 Write unit test for ChangePasswordForm
    - Test: 200 → success message, 401 → error message, form validation
    - _Requirements: 6.7, 6.8, 6.9_

- [ ] 14. Frontend new feature: ProfilePage
  - [ ] 14.1 Create `pages/ProfilePage.tsx`
    - Read user data from `useAuthStore` (fullName, role, userId)
    - Display: full name, email (fetched or from store), role with Arabic label, member-since date
    - Role Arabic labels: Administrator → "مدير النظام", Archivist → "أرشيفي", Verifier → "متحقق"
    - Include `<ChangePasswordForm />` component
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [ ]* 14.2 Write unit test for ProfilePage
    - Test: displays user info from store, includes ChangePasswordForm
    - _Requirements: 8.2, 8.3, 8.4_

- [ ] 15. Frontend new feature: UserManagementTable component
  - [ ] 15.1 Create `components/features/UserManagementTable.tsx`
    - Fetch users from `/api/admin/users` via React Query
    - Display table: name, email, role, active status (toggle)
    - Create user form: full_name, email, password, role (dropdown)
    - Inline toggle for is_active (optimistic update with revert on error)
    - Inline role change dropdown (Administrator, Archivist, Verifier)
    - On create 409: display `"البريد الإلكتروني مستخدم بالفعل."`
    - On fetch error: display `"تعذّر تحميل المستخدمين."` with retry button
    - Update table without full page reload on changes
    - _Requirements: 7.6, 7.7, 7.8, 7.9, 7.10_

  - [ ]* 15.2 Write unit test for UserManagementTable
    - Test: renders table, create form, toggle active, role change
    - _Requirements: 7.6, 7.7, 7.8, 7.9_

- [ ] 16. Frontend new feature: routing and navigation
  - [ ] 16.1 Add `/profile` route to `App.tsx`
    - Import `ProfilePage` from `./pages/ProfilePage`
    - Add `<Route path="/profile">` wrapped in `<ProtectedRoute>` (no `allowedRoles` restriction) and `<AppLayout>`
    - _Requirements: 8.1_

  - [ ] 16.2 Add `/dashboard` route to `App.tsx`
    - Import `DashboardPage` from `./pages/DashboardPage`
    - Add `<Route path="/dashboard">` wrapped in `<ProtectedRoute>` and `<AppLayout>`
    - _Requirements: 9.6_

  - [ ] 16.3 Update `Sidebar.tsx` — add profile and dashboard nav items
    - Add profile nav item: `{ path: '/profile', label: 'الملف الشخصي', icon: User, roles: ['Administrator', 'Archivist', 'Verifier'] }`
    - Add dashboard nav item: `{ path: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, roles: ['Administrator', 'Archivist', 'Verifier'] }`
    - Import `User` and `LayoutDashboard` icons from lucide-react
    - _Requirements: 8.5, 9.6_

  - [ ] 16.4 Update `AdminPage.tsx` — integrate UserManagementTable
    - Import `UserManagementTable` from `../components/features/UserManagementTable`
    - Add `<UserManagementTable />` below the existing settings cards section
    - _Requirements: 7.6, 7.10_

- [ ] 17. Frontend new feature: dashboard enhancements
  - [ ] 17.1 Update `DashboardStats.tsx` — add total verifications card
    - Add a fifth card for total verifications using `stats.total_verifications`
    - _Requirements: 9.1_

  - [ ] 17.2 Update `DashboardPage.tsx` — department and type breakdowns, loading spinners
    - Add department breakdown section: display `data.documents_by_department` as list with counts
    - Add document type breakdown section: display `data.documents_by_type` as list with counts
    - Add per-section loading spinners (show spinner for each section while loading, not just full-page)
    - Add per-section error display: `"تعذّر تحميل الإحصاءات."` on error
    - _Requirements: 9.2, 9.3, 9.4, 9.5_

- [ ] 18. Frontend new feature: search/filter dropdowns
  - [ ] 18.1 Update `DocumentListPage.tsx` — replace free-text inputs with dropdowns
    - Fetch filter options from `/api/documents/filters` via React Query
    - Replace free-text `docType` input with `<select>` populated from `filters.document_types`
    - Replace free-text `department` input with `<select>` populated from `filters.departments`
    - When filters API returns empty arrays, display empty dropdowns (no error state)
    - When filters API fails, fall back to empty dropdowns with empty strings
    - _Requirements: 10.2, 10.3, 10.4_

- [ ] 19. Checkpoint — frontend changes complete
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 20. Documentation and configuration updates
  - [ ] 20.1 Update `README.md` — heading, directory name, admin email
    - Change main heading `# UNI-ARCHIVE` → `# MITHAQ`
    - Change project directory name references from `uni-archive/` → `mithaq/`
    - Change seed admin email from `admin@uni-archive.dz` → `admin@mithaq.dz`
    - Update the "القيود المعروفة" section to remove "لا يوجد نظام تحديث كلمة المرور عبر الواجهة" and "إدارة المستخدمين متاحة عبر API فقط" (these are now resolved)
    - Add `/api/auth/change-password`, `/api/admin/users`, `/api/documents/filters` to the API table
    - _Requirements: 5.1, 5.2, 5.3_

  - [ ] 20.2 Update `.env.example` — header comment, database URL, admin email
    - Change header comment `UNI-ARCHIVE` → `MITHAQ`
    - Change `DATABASE_URL=sqlite:///./uni_archive.db` → `DATABASE_URL=sqlite:///./mithaq.db`
    - Change `SEED_ADMIN_EMAIL=admin@uni-archive.dz` → `SEED_ADMIN_EMAIL=admin@mithaq.dz`
    - _Requirements: 5.4_

  - [ ] 20.3 Update `frontend/package-lock.json` — package name
    - Change `"name": "uni-archive-frontend"` → `"name": "mithaq-frontend"` in the top-level package entry
    - _Requirements: 5.7_

- [ ] 21. Verification — no residual old brand references
  - [ ] 21.1 Verify no "uni-archive" (case-insensitive) in source code files
    - Search all files excluding `node_modules/`, `.git/`, and `__pycache__/` for "uni-archive" (case-insensitive)
    - Expected: zero matches in source code (only allowed in `.kiro/specs/` requirements and design documents)
    - _Requirements: 11.1, 11.3_

  - [ ] 21.2 Verify no "uni_archive" (case-insensitive) in source code files
    - Search all files excluding `node_modules/`, `.git/`, and `__pycache__/` for "uni_archive" (case-insensitive)
    - Expected: zero matches in source code except the `LEGACY_KEYS` constant in `authStore.ts` migration function
    - _Requirements: 11.2, 11.4_

  - [ ] 21.3 Verify migration logic in AuthStore references old keys only in migration function
    - Confirm `uni_archive_token`, `uni_archive_user_id`, `uni_archive_full_name`, `uni_archive_role` appear only within the `migrateLegacyKeys()` function and `LEGACY_KEYS` constant
    - Confirm they do not appear in `login()`, `logout()`, or store initialization
    - _Requirements: 11.4_

- [ ] 22. Final checkpoint — ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The design uses Python (backend) and TypeScript/React (frontend) — no language selection was needed
- The `AuditEvent.document_id` nullable change (task 2.2) requires a fresh SQLite database for development; for production PostgreSQL, an Alembic migration is needed
- localStorage migration is idempotent: if `mithaq_*` keys already exist, migration does not overwrite them
