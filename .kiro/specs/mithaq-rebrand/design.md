# Design Document — MITHAQ Rebrand

## Overview

This document describes the technical design for rebranding the digital archival integrity platform from "UNI-ARCHIVE" to "MITHAQ (مِيثاق)" and adding four new feature areas: password change, user management UI, user profile page, dashboard enhancements, and search/filter improvements.

The rebrand touches every layer of the stack — backend Python (FastAPI app, configs, middleware, services), frontend React/TypeScript (components, pages, stores, API client, routing), SQL schemas, Supabase edge functions, documentation, and environment files. The new features introduce three backend endpoints (`/api/auth/change-password`, `/api/admin/users` CRUD, `/api/documents/filters`) and three new frontend components (`ProfilePage.tsx`, `ChangePasswordForm.tsx`, `UserManagementTable.tsx`).

The architecture remains unchanged: FastAPI + SQLAlchemy ORM + JWT auth + bcrypt + SHA-256 hash engine + blockchain adapter stub on the backend; React 18 + TypeScript + Vite + Tailwind + Zustand + React Router + Axios + React Query on the frontend. No new dependencies are required.

---

## Architecture

The platform follows a client-server architecture with two deployment targets:

1. **Local Development**: FastAPI + SQLite + local file storage + local blockchain ledger stub
2. **Cloud (Supabase)**: Supabase Edge Function (Deno) + Supabase Postgres + Supabase Storage

Both targets share the same API contract and the same React frontend. The rebrand is a cross-cutting concern that does not change the architecture — it changes identifiers, strings, and logos across all layers.

### High-Level Diagram

```mermaid
graph TB
    subgraph Frontend ["Frontend (React + TypeScript)"]
        LP[LandingPage]
        LP2[LoginPage]
        DL[DocumentListPage]
        RG[RegisterDocumentPage]
        DD[DocumentDetailPage]
        VR[VerifyPage]
        AD[AdminPage]
        PR[ProfilePage — NEW]
        UM[UserManagementTable — NEW]
        CP[ChangePasswordForm — NEW]
        SB[Sidebar + Navbar]
        LG[Logo Component]
        AS[AuthStore — Zustand]
        AC[API Client — Axios]
    end

    subgraph Backend ["Backend (FastAPI + SQLAlchemy)"]
        MAIN[main.py]
        CFG[config.py]
        AUTH_RT["/api/auth/* routes"]
        DOC_RT["/api/documents/* routes"]
        DASH_RT["/api/dashboard/* routes"]
        ADM_RT["/api/admin/users — NEW"]
        FLT_RT["/api/documents/filters — NEW"]
        PW_RT["/api/auth/change-password — NEW"]
        SEC[core/security.py — bcrypt + JWT]
        ASVC[auth_service.py]
        DSVC[document_service.py]
        AUDSVC[audit_service.py]
        RSVC[report_service.py]
        LMW[logging_middleware.py]
    end

    subgraph Data ["Data Layer"]
        DB[(SQLite / PostgreSQL)]
        FS[File Storage]
        SUP[Supabase Edge Function]
    end

    Frontend -->|HTTP /api| Backend
    Frontend -->|HTTP /api| Supabase
    Backend --> DB
    Backend --> FS
    SUP --> DB
```

### Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| **No new dependencies** | All new features (password change, user CRUD, filters endpoint, profile page) use existing libraries (bcrypt, jose, FastAPI, React Query, Zustand, Axios) |
| **localStorage migration at load time** | AuthStore checks for legacy `uni_archive_*` keys on module initialization (in the `create()` call) and migrates them before any component renders |
| **New event type `PASSWORD_CHANGED`** | Added to the `EventType` class in `audit_event.py` and the `event_type_enum` in the SQL schema. Follows the existing pattern where all user actions are audited |
| **Filters endpoint under `/api/documents/filters`** | Co-located with the documents router since it queries the documents table. Returns distinct values from existing columns |
| **User management routes under `/api/admin/users`** | New router module `routers/admin.py` follows the existing pattern of one router file per resource area |
| **ProfilePage accessible to all authenticated users** | Route uses `ProtectedRoute` without `allowedRoles` restriction, same pattern as `/documents` |
| **Dashboard enhancements extend existing endpoint** | The existing `/api/dashboard/stats` endpoint already returns most data; we add department/type breakdowns by querying distinct values with counts |

---

## Components and Interfaces

### Backend Changes

#### 1. `main.py` — Brand & Logger Updates

```python
# Changes:
logger = logging.getLogger("mithaq")  # was "uni_archive"

app = FastAPI(
    title="MITHAQ",  # was "UNI-ARCHIVE"
    description="Digital Archival Integrity & Verification Platform",
    ...
)

# Lifespan logs:
logger.info("═══ MITHAQ يبدأ ═══")    # was "UNI-ARCHIVE يبدأ"
logger.info("═══ MITHAQ يتوقف ═══")   # was "UNI-ARCHIVE يتوقف"

# Root endpoint:
return {"name": "MITHAQ", ...}  # was "UNI-ARCHIVE"

# CORS: replace "https://uni-archive.pages.dev" with "https://mithaq.pages.dev"
```

#### 2. `config.py` — Default Values

```python
DATABASE_URL: str = "sqlite:///./mithaq.db"        # was "sqlite:///./uni_archive.db"
SEED_ADMIN_EMAIL: str = "admin@mithaq.dz"          # was "admin@uni-archive.dz"
```

#### 3. `logging_middleware.py` — Logger Name

```python
logger = logging.getLogger("mithaq")  # was "uni_archive"
```

#### 4. `report_service.py` — PDF Header

```python
story.append(Paragraph("MITHAQ", title_style))  # was "UNI-ARCHIVE"
```

#### 5. `supabase_schema.sql` — Header Comment

```sql
-- supabase_schema.sql — MITHAQ  -- was "UNI-ARCHIVE"
```

#### 6. New: `routers/admin.py` — User Management API

```python
# Pseudocode for the new admin router:
router = APIRouter(prefix="/api/admin/users", tags=["admin"])

# GET /api/admin/users — paginated list
@router.get("")
def list_users(page: int = 1, page_size: int = 20,
               db = Depends(get_db),
               current_user = Depends(require_admin)):
    # Query users, return list with id, full_name, email, role, is_active, created_at

# POST /api/admin/users — create user
@router.post("", status_code=201)
def create_user(payload: UserCreateRequest,
                db = Depends(get_db),
                current_user = Depends(require_admin)):
    # Check email uniqueness → 409 "البريد الإلكتروني مستخدم بالفعل."
    # Hash password with bcrypt, create user, return 201

# PATCH /api/admin/users/{user_id} — update user
@router.patch("/{user_id}")
def update_user(user_id: str, payload: UserUpdateRequest,
                db = Depends(get_db),
                current_user = Depends(require_admin)):
    # Update is_active and/or role fields, return updated user
```

**New Pydantic schemas** (in `schemas/admin.py`):

```python
class UserCreateRequest(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    password: str = Field(..., min_length=1)
    role: str  # "Administrator" | "Archivist" | "Verifier"

class UserUpdateRequest(BaseModel):
    is_active: Optional[bool] = None
    role: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    full_name: str
    email: str
    role: str
    is_active: bool
    created_at: datetime
```

#### 7. New: Password Change Endpoint (in `routers/auth.py`)

```python
@router.post("/change-password")
def change_password(payload: ChangePasswordRequest,
                    current_user = Depends(get_current_user),
                    db = Depends(get_db)):
    # Verify current password → 401 "كلمة المرور الحالية غير صحيحة."
    # Hash new password, update user record
    # Create audit event (event_type="PASSWORD_CHANGED", document_id=<dummy?>)
    # Return 200 "تم تغيير كلمة المرور بنجاح."
```

**New Pydantic schema** (in `schemas/auth.py`):

```python
class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str
```

#### 8. New: `EventType.PASSWORD_CHANGED` (in `models/audit_event.py`)

```python
class EventType:
    DOCUMENT_REGISTERED = "DOCUMENT_REGISTERED"
    VERSION_CREATED = "VERSION_CREATED"
    VERIFICATION_PERFORMED = "VERIFICATION_PERFORMED"
    BLOCKCHAIN_ERROR = "BLOCKCHAIN_ERROR"
    PASSWORD_CHANGED = "PASSWORD_CHANGED"  # NEW
    ALL = [DOCUMENT_REGISTERED, VERSION_CREATED, VERIFICATION_PERFORMED,
           BLOCKCHAIN_ERROR, PASSWORD_CHANGED]
```

**Note**: The `AuditEvent` model has a `document_id` foreign key that is `nullable=False`. Since a password change is not tied to a document, we need to make `document_id` nullable. This is a schema migration consideration.

#### 9. New: Filters Endpoint (in `routers/documents.py`)

```python
@router.get("/filters")
def get_filters(db = Depends(get_db),
                current_user = Depends(get_current_user)):
    # Query DISTINCT document_type from documents table
    # Query DISTINCT department from documents table
    # Return {"document_types": [...], "departments": [...]}
```

### Frontend Changes

#### 10. `Logo.tsx` — New SVG

The Logo component keeps the same interface (`size`, `className`, `variant`) and the same color palette (Navy #123B56, Teal #0F807B, Gold #D9A83E). The SVG path changes to represent the MITHAQ brand identity (a covenant/seal motif). The `aria-label` changes from `"شعار UNI-ARCHIVE"` to `"شعار مِيثاق"`.

```tsx
interface LogoProps {
  size?: number
  className?: string
  variant?: 'light' | 'dark'
}
// Same interface, new SVG paths, aria-label="شعار مِيثاق"
```

#### 11. `authStore.ts` — Key Migration

```typescript
// New keys:
const KEYS = {
  TOKEN: 'mithaq_token',
  USER_ID: 'mithaq_user_id',
  FULL_NAME: 'mithaq_full_name',
  ROLE: 'mithaq_role',
}

// Legacy keys (used ONLY in migration function):
const LEGACY_KEYS = {
  TOKEN: 'uni_archive_token',
  USER_ID: 'uni_archive_user_id',
  FULL_NAME: 'uni_archive_full_name',
  ROLE: 'uni_archive_role',
}

// Migration function (runs on store initialization):
function migrateLegacyKeys() {
  for (const [newKey, oldKey] of Object.entries({...})) {
    const value = localStorage.getItem(oldKey)
    if (value !== null) {
      localStorage.setItem(newKey, value)
      localStorage.removeItem(oldKey)
    }
  }
}

// Store initialization reads from mithaq_* keys
export const useAuthStore = create<AuthState>((set) => {
  migrateLegacyKeys()  // runs before reading
  return {
    token: localStorage.getItem(KEYS.TOKEN),
    userId: localStorage.getItem(KEYS.USER_ID),
    ...
  }
})
```

#### 12. `api/client.ts` — Token Key Update

```typescript
// Request interceptor:
const token = localStorage.getItem('mithaq_token')  // was 'uni_archive_token'

// 401 interceptor:
localStorage.removeItem('mithaq_token')   // was 'uni_archive_token'
localStorage.removeItem('mithaq_user')    // was 'uni_archive_user'
```

#### 13. New: `ProfilePage.tsx`

```tsx
// Route: /profile (all authenticated users)
// Displays: full_name, email, role (Arabic label), member-since date
// Includes: <ChangePasswordForm /> component
// Reads from: useAuthStore for user data
```

#### 14. New: `ChangePasswordForm.tsx`

```tsx
// Props: none (reads user from store, calls /api/auth/change-password)
// State: currentPassword, newPassword, loading, error, success
// On 200: display "تم تغيير كلمة المرور بنجاح."
// On 401: display "كلمة المرور الحالية غير صحيحة."
```

#### 15. New: `UserManagementTable.tsx`

```tsx
// Props: none (fetches from /api/admin/users)
// Features: table of users (name, email, role, active status)
//           create user form (full_name, email, password, role)
//           inline toggle for is_active
//           inline role change dropdown
// Uses React Query for data fetching and optimistic updates
```

#### 16. `App.tsx` — New Route

```tsx
// Add:
import ProfilePage from './pages/ProfilePage'

<Route path="/profile" element={
  <ProtectedRoute>
    <AppLayout><ProfilePage /></AppLayout>
  </ProtectedRoute>
} />
```

#### 17. `Sidebar.tsx` — Brand Text + Profile Link

```tsx
// Brand text: "MITHAQ" (was "UNI-ARCHIVE")
// Add profile nav item:
{ path: '/profile', label: 'الملف الشخصي', icon: User, roles: ['Administrator', 'Archivist', 'Verifier'] }
```

#### 18. `AdminPage.tsx` — Version + User Management

```tsx
// Version: "MITHAQ v1.0.0" (was "UNI-ARCHIVE v1.0.0")
// Add <UserManagementTable /> component
```

#### 19. `DocumentListPage.tsx` — Dropdown Filters

```tsx
// Replace free-text inputs with <select> dropdowns populated from /api/documents/filters
// Fetch filter options via React Query
// Empty dropdowns when API returns no data (no error state)
```

#### 20. `DashboardPage.tsx` — Enhanced Stats

```tsx
// Add department breakdown section (bar chart or list with counts)
// Add document type breakdown section
// Add loading spinners per section
// Uses existing /api/dashboard/stats endpoint (extended response)
```

#### 21. Brand Text Updates (Multiple Files)

| File | Old Text | New Text |
|------|----------|----------|
| `package.json` | `"name": "uni-archive-frontend"` | `"name": "mithaq-frontend"` |
| `index.html` | `<title>UNI-ARCHIVE</title>` | `<title>MITHAQ</title>` |
| `Sidebar.tsx` | `UNI-ARCHIVE` | `MITHAQ` |
| `Navbar.tsx` | `UNI-ARCHIVE` | `MITHAQ` |
| `LandingPage.tsx` (navbar) | `UNI-ARCHIVE` | `MITHAQ` |
| `LandingPage.tsx` (footer) | `UNI-ARCHIVE` | `MITHAQ` |
| `LandingPage.tsx` (comparison table) | `UNI-ARCHIVE` | `MITHAQ` |
| `LandingPage.tsx` ("why choose") | `UNI-ARCHIVE` | `MITHAQ` |
| `LoginPage.tsx` (heading) | `UNI-ARCHIVE` | `MITHAQ` |
| `LoginPage.tsx` (placeholder) | `admin@uni-archive.dz` | `admin@mithaq.dz` |
| `LoginPage.tsx` (demo creds) | `admin@uni-archive.dz` | `admin@mithaq.dz` |
| `AdminPage.tsx` (version) | `UNI-ARCHIVE v1.0.0` | `MITHAQ v1.0.0` |
| `tailwind.config.ts` (comment) | `UNI-ARCHIVE` | `MITHAQ` |

### Documentation & Config Changes

| File | Change |
|------|--------|
| `README.md` | Heading → "MITHAQ", directory ref → `mithaq/`, admin email → `admin@mithaq.dz` |
| `.env.example` | Header comment → "MITHAQ", `DATABASE_URL` → `mithaq.db`, admin email → `admin@mithaq.dz` |
| `supabase/functions/api/index.ts` | Header comment → "MITHAQ", `JWT_SECRET` default → `mithaq-secret-key-2026`, seed admin email → `admin@mithaq.dz` |
| `supabase/seed_admin.sql` | Admin email → `admin@mithaq.dz` |
| `package-lock.json` | Package name → `mithaq-frontend` |

---

## Data Models

### Existing Models (No Structural Changes)

All five existing database models remain structurally unchanged:

1. **User** (`users` table) — id, full_name, email, password_hash, role, created_at, is_active
2. **Document** (`documents` table) — id, title, document_type, description, department, issuing_authority, document_date, created_at, created_by, current_version_id
3. **DocumentVersion** (`document_versions` table) — id, document_id, version_number, original_filename, storage_path, mime_type, file_size, sha256_hash, registered_at, registered_by, previous_version_id, blockchain_tx_id, ledger_status
4. **AuditEvent** (`audit_events` table) — id, document_id, version_id, event_type, actor_id, occurred_at, verification_result, submitted_hash, blockchain_tx_id, details
5. **BlockchainTransaction** (`blockchain_transactions` table) — id, document_id, version_id, transaction_id, block_number, transaction_status, submitted_at, confirmed_at

### Schema Modification: `AuditEvent.document_id` Nullability

The existing `AuditEvent` model defines `document_id` as `nullable=False` with a foreign key to `documents.id`. The new `PASSWORD_CHANGED` event type is not associated with any document. Two approaches:

**Option A (Recommended): Make `document_id` nullable**
- Change `Column(String(36), ForeignKey("documents.id"), nullable=False)` to `nullable=True`
- Requires an Alembic migration for production databases
- For SQLite development, the `create_tables()` call in lifespan will create the new schema on a fresh database

**Option B: Use a sentinel document ID**
- Create a special "system" document record and point password change events to it
- Avoids schema migration but is a hack

We choose Option A. The Alembic migration is straightforward:

```python
# Alembic migration
def upgrade():
    op.alter_column('audit_events', 'document_id', nullable=True)

def downgrade():
    op.alter_column('audit_events', 'document_id', nullable=False)
```

### New Event Type

```python
# Added to EventType class:
PASSWORD_CHANGED = "PASSWORD_CHANGED"

# Added to event_type_enum in SQL:
DO $ BEGIN
  CREATE TYPE event_type_enum AS ENUM (
    'DOCUMENT_REGISTERED', 'VERSION_CREATED',
    'VERIFICATION_PERFORMED', 'BLOCKCHAIN_ERROR',
    'PASSWORD_CHANGED'  -- NEW
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $;
```

### New Pydantic Schemas

```python
# schemas/auth.py — addition:
class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str

class ChangePasswordResponse(BaseModel):
    message: str  # "تم تغيير كلمة المرور بنجاح."

# schemas/admin.py — new file:
class UserCreateRequest(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    password: str = Field(..., min_length=1)
    role: str  # validated against UserRole.ALL

class UserUpdateRequest(BaseModel):
    is_active: Optional[bool] = None
    role: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    full_name: str
    email: str
    role: str
    is_active: bool
    created_at: datetime

class UserListResponse(BaseModel):
    items: List[UserResponse]
    total: int
    page: int
    page_size: int

# schemas/document.py — addition:
class FiltersResponse(BaseModel):
    document_types: List[str]
    departments: List[str]
```

### Extended Dashboard Response

The `/api/dashboard/stats` response is extended with two new fields:

```python
# Extended response:
{
    "total_documents": int,
    "total_versions": int,
    "total_verifications": int,
    "total_match": int,
    "total_mismatch": int,
    "recent_documents": [...],
    "recent_audit_events": [...],
    # NEW fields:
    "documents_by_department": [{"department": str, "count": int}],
    "documents_by_type": [{"document_type": str, "count": int}]
}
```

```mermaid
erDiagram
    users ||--o{ documents : creates
    users ||--o{ audit_events : triggers
    users ||--o{ document_versions : registers
    documents ||--o{ document_versions : has
    documents ||--o{ audit_events : tracked_by
    document_versions ||--o{ audit_events : referenced_by
    documents ||--o{ blockchain_transactions : has
    document_versions ||--o{ blockchain_transactions : has

    users {
        string id PK
        string full_name
        string email UK
        string password_hash
        string role
        datetime created_at
        boolean is_active
    }

    audit_events {
        string id PK
        string document_id FK "nullable (NEW)"
        string version_id FK
        string event_type
        string actor_id FK
        datetime occurred_at
        string verification_result
        string submitted_hash
        string blockchain_tx_id
        text details
    }
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: localStorage Key Migration Preserves Values

*For any* set of legacy `uni_archive_*` localStorage keys containing valid authentication data, after the AuthStore initialization completes, the `mithaq_*` keys SHALL contain the same values and the `uni_archive_*` keys SHALL be removed from localStorage.

**Validates: Requirements 4.2, 4.3**

### Property 2: API Client Uses Mithaq Token

*For any* authenticated API request, the Authorization header SHALL contain the JWT value stored in `mithaq_token` in localStorage, and never the value from `uni_archive_token`.

**Validates: Requirements 4.4**

### Property 3: 401 Response Clears Mithaq Keys

*For any* 401 response from the API, the API client SHALL remove `mithaq_token` and `mithaq_user` from localStorage and redirect to `/login`.

**Validates: Requirements 4.5**

### Property 4: Login Stores Under Mithaq Keys

*For any* successful login, the AuthStore SHALL persist `token`, `user_id`, `full_name`, and `role` using `mithaq_*` prefixed keys in localStorage.

**Validates: Requirements 4.6**

### Property 5: Logout Removes Mithaq Keys

*For any* logout action, the AuthStore SHALL remove all `mithaq_*` keys from localStorage and set `isAuthenticated` to false.

**Validates: Requirements 4.7**

### Property 6: Password Change Verifies Current Password

*For any* authenticated user, when a change-password request is made with an incorrect `current_password`, the backend SHALL return HTTP 401 with message "كلمة المرور الحالية غير صحيحة." and the user's password hash SHALL remain unchanged.

**Validates: Requirements 6.1, 6.2**

### Property 7: Password Change Updates Hash and Audits

*For any* authenticated user, when a change-password request is made with a correct `current_password` and a valid `new_password`, the backend SHALL hash the new password with bcrypt, update the user record, create an audit event of type `PASSWORD_CHANGED`, and return HTTP 200 with message "تم تغيير كلمة المرور بنجاح."

**Validates: Requirements 6.3, 6.4, 6.6**

### Property 8: User Creation Rejects Duplicate Email

*For any* create-user request with an email that already exists in the database, the backend SHALL return HTTP 409 with message "البريد الإلكتروني مستخدم بالفعل." and SHALL NOT create a new user record.

**Validates: Requirements 7.3**

### Property 9: User Creation Hashes Password

*For any* create-user request with valid fields, the backend SHALL hash the password with bcrypt (not plain text), store the hash in `password_hash`, and return HTTP 201 with the user record (excluding password_hash).

**Validates: Requirements 7.2**

### Property 10: User Update Modifies Specified Fields

*For any* PATCH request to `/api/admin/users/{user_id}` with `is_active` and/or `role` fields, the backend SHALL update only the specified fields and return the full updated user record.

**Validates: Requirements 7.4**

### Property 11: Admin Endpoints Require Administrator Role

*For any* request to `/api/admin/users/*` endpoints from a non-Administrator user, the backend SHALL return HTTP 403.

**Validates: Requirements 7.5**

### Property 12: Filters Return Distinct Values

*For any* GET request to `/api/documents/filters` with a database containing documents, the backend SHALL return only distinct values from the `document_type` and `department` columns, with no duplicates.

**Validates: Requirements 10.1**

### Property 13: No Residual Old Brand in Source

*For any* source code file (excluding `node_modules/`, `.git/`, and the AuthStore migration function), a case-insensitive search for "uni-archive" and "uni_archive" SHALL return zero matches.

**Validates: Requirements 11.1, 11.2, 11.3**

### Property 14: Migration References Old Keys Only in Migration Function

*For any* reference to `uni_archive_token`, `uni_archive_user_id`, `uni_archive_full_name`, or `uni_archive_role` in the AuthStore, the reference SHALL occur only within the migration function, not in the login, logout, or initialization logic.

**Validates: Requirements 11.4**

---

## Error Handling

### Backend Error Responses

| Endpoint | Condition | Status | Message |
|----------|-----------|--------|---------|
| `POST /api/auth/change-password` | Current password incorrect | 401 | `كلمة المرور الحالية غير صحيحة.` |
| `POST /api/auth/change-password` | Not authenticated | 401 | `انتهت صلاحية الجلسة. يرجى تسجيل الدخول مجدداً.` |
| `POST /api/auth/change-password` | Missing fields | 422 | (FastAPI auto-generated validation error) |
| `POST /api/admin/users` | Email exists | 409 | `البريد الإلكتروني مستخدم بالفعل.` |
| `POST /api/admin/users` | Not admin | 403 | `صلاحيات غير كافية. الدور المطلوب: Administrator` |
| `POST /api/admin/users` | Invalid role value | 422 | (FastAPI auto-generated validation error) |
| `PATCH /api/admin/users/{id}` | User not found | 404 | `المستخدم غير موجود.` |
| `PATCH /api/admin/users/{id}` | Not admin | 403 | `صلاحيات غير كافية. الدور المطلوب: Administrator` |
| `GET /api/documents/filters` | Not authenticated | 401 | `انتهت صلاحية الجلسة. يرجى تسجيل الدخول مجدداً.` |
| `GET /api/admin/users` | Not admin | 403 | `صلاحيات غير كافية. الدور المطلوب: Administrator` |

### Frontend Error Handling

| Component | Condition | Behavior |
|-----------|-----------|----------|
| `ChangePasswordForm` | 401 response | Display "كلمة المرور الحالية غير صحيحة." in red error box |
| `ChangePasswordForm` | 200 response | Display "تم تغيير كلمة المرور بنجاح." in green success box |
| `ChangePasswordForm` | Network error | Display "حدث خطأ أثناء الاتصال بالخادم. حاول مجدداً." |
| `UserManagementTable` | Create user 409 | Display "البريد الإلكتروني مستخدم بالفعل." |
| `UserManagementTable` | Update user error | Display error message, revert optimistic update |
| `UserManagementTable` | Fetch users error | Display "تعذّر تحميل المستخدمين." with retry button |
| `DocumentListPage` | Filters API returns empty | Display empty dropdowns (no error state) |
| `DocumentListPage` | Filters API fails | Display empty dropdowns, fall back to empty strings |
| `DashboardPage` | Stats loading | Display spinner per section |
| `DashboardPage` | Stats error | Display "تعذّر تحميل الإحصاءات." per section |
| `ProfilePage` | User not authenticated | Redirect to `/login` (via ProtectedRoute) |

### Migration Safety

The localStorage migration is designed to be idempotent and safe:
- If `mithaq_*` keys already exist, migration does not overwrite them (checks `uni_archive_*` first)
- If `uni_archive_*` keys don't exist, migration is a no-op
- If migration is interrupted (e.g., tab closed mid-execution), the next load re-runs migration safely
- Removing old keys after copying prevents duplicate sessions

---

## Testing Strategy

### Dual Testing Approach

- **Unit tests**: Verify specific examples, edge cases, and error conditions
- **Property tests**: Verify universal properties across generated inputs (Hypothesis for Python, vitest + fast-check for TypeScript)
- **Integration tests**: Verify API endpoints end-to-end with a test database

### Backend Tests

#### Unit Tests (`tests/unit/`)

| Test | What it verifies |
|------|-----------------|
| `test_security.py` (extend) | `hash_password` + `verify_password` round-trip, password change verification |
| `test_admin_service.py` (new) | User creation with valid data, duplicate email rejection, role validation |
| `test_filters.py` (new) | Filters endpoint returns distinct values, handles empty database |

#### Property Tests (`tests/property/`)

| Test | What it verifies |
|------|-----------------|
| `test_auth_properties.py` (extend) | Password change: correct current password → hash updated + audit event created; incorrect → 401 + hash unchanged |
| `test_user_management.py` (new) | User creation: any valid user → password hashed + returned without hash; duplicate email → 409 |
| `test_filters_properties.py` (new) | For any document set, filters return distinct values with no duplicates |

**Property test configuration**:
- Library: Hypothesis (Python)
- Minimum 100 iterations per property
- Tag format: `# Feature: mithaq-rebrand, Property N: <description>`

#### Integration Tests (`tests/integration/`)

| Test | What it verifies |
|------|-----------------|
| `test_change_password_api.py` (new) | Full POST `/api/auth/change-password` flow: auth required, correct/incorrect password, audit event created |
| `test_admin_users_api.py` (new) | Full CRUD for `/api/admin/users`: list, create, update, 403 for non-admin |
| `test_filters_api.py` (new) | GET `/api/documents/filters`: auth required, returns distinct types/departments |

### Frontend Tests

| Test | What it verifies |
|------|-----------------|
| `Logo.test.tsx` (new) | Renders with correct props, aria-label is "شعار مِيثاق", variant prop affects colors |
| `authStore.test.ts` (new) | Migration: legacy keys → mithaq keys, old keys removed, idempotent |
| `ChangePasswordForm.test.tsx` (new) | 200 → success message, 401 → error message, form validation |
| `UserManagementTable.test.tsx` (new) | Renders table, create form, toggle active, role change |
| `ProfilePage.test.tsx` (new) | Displays user info from store, includes ChangePasswordForm |

**Frontend test configuration**:
- Library: vitest + @testing-library/react + fast-check (for PBT)
- Minimum 100 iterations per property test
- Tag format: `// Feature: mithaq-rebrand, Property N: <description>`

### PBT Applicability Assessment

This feature is a mix of rebranding (string/config changes) and new functionality (API endpoints, UI components). PBT is applicable to the new backend logic (password change, user CRUD, filters) and the localStorage migration logic. PBT is NOT applicable to the rebranding string changes (those are verified by a grep-based check, not property tests).

**PBT-applicable areas**:
- Password change verification (Property 6, 7)
- User CRUD operations (Property 8, 9, 10)
- localStorage key migration (Property 1)
- Filters endpoint (Property 12)

**Non-PBT areas** (use example/integration tests):
- Brand text changes (verified by grep)
- Logo SVG rendering (snapshot test)
- Route addition for `/profile` (example test)
- Dashboard UI enhancements (snapshot/visual test)
