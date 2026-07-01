# TundraAngular - Frontend Architecture & Onboarding Guide

> **Audience:** New Frontend Developers | SRE/Support Engineers | Security & Compliance Reviewers | Architects

---

## 📋 Table of Contents

1. [Quick Start (30 Minutes)](#quick-start-30-minutes)
2. [Application Overview](#application-overview)
3. [Architecture](#architecture)
4. [Authentication & Authorization](#authentication--authorization)
5. [End-to-End User Flows](#end-to-end-user-flows)
6. [API Integration & Data Contracts](#api-integration--data-contracts)
7. [Configuration, Environments & Secrets](#configuration-environments--secrets)
8. [Security Considerations](#security-considerations)
9. [Code Updates & Release Process](#code-updates--release-process)
10. [Operational Runbook](#operational-runbook)
11. [Needs Confirmation](#needs-confirmation)

---

## 🚀 Quick Start (30 Minutes)

### Prerequisites

- Node.js 24.6.0+ (see `package.json`)
- npm/yarn package manager
- Git access to `genesis-GPD_Web_Modernization` repository
- Azure AD B2C credentials (ask your team lead)
- [Visual Studio Code](https://code.visualstudio.com/) or JetBrains IDE

### Development Setup

```bash
# 1. Clone the repository
cd genesis-GPD_Web_Modernization

# 2. Install dependencies
npm install

# 3. Start dev server (Angular CLI v20.3.2)
npm start
# Navigate to http://localhost:4200/

# 4. Run tests
npm test                    # Unit tests via Karma
npm run test-coverage       # With coverage report

# 5. Build for production
npm run build               # Outputs to dist/tundra-angular/

# 6. Code quality checks
npm run lint                # ESLint check
npm run fixup-code          # Auto-format with Prettier + fix linting
```

### What You'll See First

1. **Browser opens:** `http://localhost:4200/` → redirects to `/en` (English locale)
2. **Entry guard triggers** → checks Azure AD B2C token validity
3. **Not logged in?** → redirects to `/login` page
4. **Logged in?** → shows `/en/home` (dashboard)
5. **Nav opens:** Top nav bar + side nav with role-based menu items

### Key Files to Know

| File                            | Purpose                                         |
| ------------------------------- | ----------------------------------------------- |
| `src/main.ts`                   | Angular bootstrap entry point                   |
| `src/app/app.component.ts`      | Root shell; handles auth init & user language   |
| `src/app/app.routing.module.ts` | Route definitions for all features              |
| `src/app/core/auth/`            | Azure AD B2C auth logic, MSAL interceptors      |
| `src/app/components/`           | Feature modules (home, admin, operations, etc.) |
| `src/app/core/services/`        | API clients, state management, user data        |
| `.angular/`                     | Angular config & build outputs                  |

---

## 🏗️ Application Overview

### Framework & Stack

```
Frontend Framework:    Angular 20.3.1
Language:             TypeScript 5.9.3
UI Components:        Angular Material 20.2.4, Ionic 8.7.9
Auth:                 Azure MSAL 4.0.21 (OAuth Authorization Code + PKCE)
State Management:     RxJS 7.8.1 (Observable-based, no Redux/NgRx)
Styling:              SCSS, Material Design Indigo-Pink Theme
Internationalization: 6 languages (EN, FR, DE, ES, TR, ZH)
Package Manager:      npm
Build Tool:           Angular CLI 20.3.2 (@angular/build)
Testing:              Jasmine 3.8.0 + Karma 6.4.4
Linting:              ESLint 9.39.1 + TypeScript ESLint
CI/CD:                Jenkins (Windows PowerShell)
```

### Major Feature Modules

```
/src/app/
├── components/
│   ├── home/                      # Dashboard & home page
│   ├── login/                     # Azure AD B2C login flow
│   ├── admin/                     # User, location, device, route management
│   │   ├── access-point/          # ADL (Access Point) management
│   │   ├── building-scan/         # Building scan operations
│   │   └── ...
│   ├── operations/                # Package tracking, route summaries, file uploads
│   │   ├── route-summary/
│   │   ├── pickup-assignment/
│   │   └── shared/file-upload/    # Multi-file upload dialog
│   ├── exceptions/                # Exception handling, intercepts
│   ├── messaging/                 # Internal messages
│   ├── reports/                   # Analytics dashboards, export to PDF/Excel
│   ├── shared/                    # Reusable components, pipes, modals
│   ├── side-nav/                  # Navigation drawer (role-based)
│   ├── top-nav/                   # Header with user profile
│   └── banner/                    # Success/error toast notifications
├── core/
│   ├── auth/                      # MSAL, token acquisition, route guards
│   ├── services/                  # API clients (data, user, operations, etc.)
│   ├── models/                    # TypeScript interfaces & DTOs
│   ├── enums/                     # Constants (roles, screens, stops, etc.)
│   ├── utils/                     # Helper functions (PDF export, validation, etc.)
│   └── directives/                # Custom Angular directives
└── [app shell files]
    ├── app.component.ts           # Root component (layout orchestration)
    ├── app.module.ts              # Module declarations, MSAL setup
    ├── app.routing.module.ts      # Route definitions
    └── locale.config.ts           # i18n locale state
```

### Entry Points & Bootstrap

**1. Browser → index.html**

- Content Security Policy (CSP) configured to allow auth via `login.microsoftonline.com`, `b2clogin.com`
- Polyfills for Angular, Localization, Zone.js
- UX web components loaded via `@ux/components`

**2. src/main.ts**

```typescript
// Register UX web components
defineCustomUpsElements(window);
// Bootstrap AppModule
platformBrowser().bootstrapModule(AppModule);
```

**3. src/app/app.module.ts**

- Declares MSAL instance via `PublicClientApplication`
- Configures MSAL interceptor → adds Bearer token to all API calls to `environment.apiUrl`
- Registers route guards (`EntryGuard`)
- Sets up Material & Ionic themes

**4. src/app/app.component.ts (AppShell)**

```
┌─────────────────────────────────────┐
│       TopNavComponent               │  (user profile, logout)
├──────────┬──────────────────────────┤
│          │                          │
│ SideNav  │   <router-outlet>        │  (lazy-loaded feature modules)
│ (role-   │   AppComponent layout    │
│  based)  │                          │
│          │                          │
└──────────┴──────────────────────────┘
```

**5. src/app/app.routing.module.ts**

- Multi-language routing: `/:language/` (en, fr, de, es, tr, zh)
- Protected routes via `EntryGuard` (checks MSAL token validity)
- Lazy-loaded feature modules (admin, operations, exceptions, messaging, reports)
- Auth redirect handler at `/auth` for MSAL callback

---

## 🔐 Architecture

### High-Level Data Flow

```mermaid
graph LR
    Browser["🌐 Browser<br/>(User)"]
    CSP["Content Security<br/>Policy"]
    NG["Angular 20<br/>AppShell"]
    Auth["Azure AD B2C<br/>MSAL 4.0.21<br/>OAuth Code + PKCE"]
    Interceptor["HTTP Interceptor<br/>(OutgoingInterceptor)"]
    API["🔌 API Gateway<br/>gpdwebrdf/<br/>or<br/>genesis/gpd/web/v2/"]
    Backend["Backend Services<br/>(Spring Boot)<br/>Package Tracking<br/>User Management<br/>Reports"]
    DB["Database"]

    Browser -->|Request| CSP
    CSP -->|Check policy| NG
    NG -->|Token needed| Auth
    Auth -->|Access Token<br/>Bearer| Interceptor
    Interceptor -->|Attach header| API
    API -->|Route to service| Backend
    Backend -->|CRUD ops| DB
    DB -->|Response| Backend
    Backend -->|JSON/PDF| API
    API -->|200/4xx/5xx| Browser
    Browser -->|Display<br/>or Error| NG
```

### Frontend → API → Backend

| Layer           | Domain                                            | Details                                             |
| --------------- | ------------------------------------------------- | --------------------------------------------------- |
| **Browser**     | `(prod) or` (dev)                                 | Static SPA, cached                                  |
| **App Shell**   | Angular 20 components, Material UI, routing       | TypeScript, SCSS, RxJS                              |
| **HTTP Client** | HttpClient (Angular common) + OutgoingInterceptor | Adds Bearer token, retries?                         |
| **Auth**        | Azure AD B2C (tenant: upsb2c.b2clogin.com)        | OAuth AuthCode + PKCE, token refresh                |
| **API Gateway** | `` (prod) or Genesis internal (dev)               | REST endpoints, token validation, CORS              |
| **Backend**     | Spring Boot microservices                         | Package mgmt, User mgmt, Reports, Delivery tracking |
| **Database**    | Oracle? SQL? (Needs confirmation)                 | Transactional data, user roles, access points       |

### Security Boundaries

1. **CSP (Content Security Policy)** - index.html
   - Restricts inline scripts (mitigates XSS)
   - Allows connect-src to auth & API domains only
   - No frame-src (blocks clickjacking)

2. **MSAL Token Storage**
   - Default: sessionStorage (cleared on browser close)
   - Token refresh handled automatically by MSAL

3. **API Call Security**
   - All requests to `environment.apiUrl` receive Bearer token (via `OutgoingInterceptor`)
   - 401/403 errors trigger re-auth or error banner

4. **TLS Termination**
   - Assumed at API gateway / reverse proxy
   - Frontend enforces HTTPS in production config

---

## 🔑 Authentication & Authorization

### Login Flow (Happy Path)

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant Login as LoginComponent
    participant Auth as AuthenticationService
    participant MSAL as Azure B2C
    participant Guard as EntryGuard
    participant Home as HomeComponent

    User->>Browser: Visit
    Browser->>Login: Redirect to /login (not authenticated)
    Login->>User: Show "Continue" button
    User->>Login: Click "Continue"
    Login->>Auth: loginInteractively()
    Auth->>MSAL: loginRedirect({ scopes, redirectUri })
    MSAL->>Browser: Popup/redirect to login.microsoftonline.com
    User->>MSAL: Enter Azure AD credentials
    MSAL->>Browser: Redirect back to redirectUri (/auth)
    Browser->>Guard: EntryGuard -> handleRedirect()
    Guard->>Auth: handleRedirect() -> acquire token
    Auth->>MSAL: Get account & access token
    MSAL->>Auth: Return AuthenticationResult
    Auth->>Auth: Check isValidSession, firstTimeLogin()
    Auth->>Auth: Fetch user roles, set currentUser$
    Auth->>Guard: Return true
    Guard->>Browser: Allow route
    Browser->>Home: Navigate to /en/home
    Home->>User: Render dashboard
```

### Token Acquisition & Refresh

**File:** `src/app/core/auth/authentication/authentication.service.ts` (323 lines)

```typescript
// 1. Initial token get (on app init)
acquireToken(request, scope, next) {
  // MSAL handles cache + refresh automatically
  return msalService.acquireTokenSilent({
    scopes: environment.B2E_scope,
    account: activeAccount
  })
}

// 2. Interceptor attaches Bearer token
// File: src/app/core/auth/outgoing.interceptor.ts
intercept(request, next) {
  const result = authService.acquireToken(...)
  headers = headers.set('Authorization', `Bearer ${result.accessToken}`)
  return next.handle(requestClone)
}

// 3. On 401 → MSAL auto-refreshes or re-logs in
```

### Protected Scopes & Roles

**Configuration:** `src/environments/environment*.ts`

```typescript
// Example: environment.production.ts
B2E_clientId: "4bf13fc2-fd5a-4b25-8feb-4468998a985f";
B2E_scope: ["openid", "profile", "api://4bf13fc2-fd5a-4b25-8feb-4468998a985f/app_access"];
```

**User Roles (Enum)** `src/app/core/enums/user-roles.enum.ts`

```typescript
(ADMIN, GROUPADMIN, HD, REPORTS, GROUPMANAGER, GROUP, LOCMGR, USER, RETAIL);
```

**Role-Based Access Control (RBAC)**

- File: `src/app/core/enums/role-permissions.enum.ts`
- Screens & Reports mapped to roles
- Side nav conditionally renders menu items based on user role
- Routes **not** explicitly guarded → recommend adding route guards per feature

**Example:**

```typescript
// In SideNavComponent
if (user.role === UserRoles.ADMIN) {
  showAdminMenu = true; // User/Location/Route/Device admin
}
if (user.role === UserRoles.REPORTS) {
  showReportsMenu = true;
}
```

### Logout Flow

**Routes:**

- `/logout` → `LogoutComponent`
- Calls MSALSERVICE.logout()
- Clears session storage
- Redirects to login

---

## 📊 End-to-End User Flows

### Flow 1: User Login & Home Page Load

**User Goal:** New user logs in and sees personalized dashboard

**Steps:**

1. User arrives at ``→ redirected to`/en`
2. `EntryGuard` checks MSAL token → not found
3. Route redirects to `/login` (LoginComponent)
4. User clicks "Continue with Azure AD"
5. Browser redirects to `https://login.microsoftonline.com/` (MSAL auth flow)
6. User enters credentials
7. Redirect back to app with auth code
8. MSAL exchanges code for tokens (Bearer token stored in sessionStorage)
9. `EntryGuard` validates → returns true
10. Route navigates to `/en/home` (HomeComponent)
11. HomeComponent calls `userService.getCurrentUser$()`
12. API call: `GET /gpdwebrdf/user-management/get-user` (Bearer token in header)
13. Response: User profile with role, location, default language
14. Dashboard renders with role-based menu items

**Data/State Changes:**

- `authService.isValidSession()` = true
- `userService.currentUserSubject$` updated with user profile
- `currentLocale()` set based on user.defaultLanguage
- Side nav menu items rendered based on user.role

**Network Calls:**

1. `POST https://login.microsoftonline.com/e7520e4d-d5a0-488d-9e9f-949faae7dce8/oauth2/v2.0/token`
   - Client ID, redirect URI, auth code
   - Returns: `{ accessToken, idToken, expiresIn, ... }`

2. `GET /user-management/get-user`
   - Header: `Authorization: Bearer <access_token>`
   - Response: `{ userId, userName, role, location, defaultLanguage, ... }`

**AuthN/AuthZ Checks:**

- MSAL token expiry (auto-refresh within 300sec buffer)
- 401 response → re-authenticate
- User role checked in side nav → conditional menu rendering

**Failure Paths:**

- No credentials → show login page
- Invalid credentials → Azure AD returns error → LoginComponent shows error banner
- 401 from API → retry with fresh token or redirect to login
- AADB2C90118 error (password reset) → trigger password reset flow

**Observability:**

- Browser console: `console.error()` for auth failures
- Check sessionStorage: `sessionStorage.getItem('msal.idtoken.cache')`
- Network tab: Look for `/token` POST and `/get-user` GET

**Code Pointers:**

- `src/app/core/auth/authentication/authentication.service.ts` - token logic
- `src/app/core/auth/entry.guard.ts` - route protection
- `src/app/components/login/login.component.ts` - UI
- `src/app/core/services/user/user.service.ts` - user API client
- `src/app/app.component.ts` - locale check on init

---

### Flow 2: Package Tracking (Operations/Package Management)

**User Goal:** Operator searches for a package by tracking number and views history

**Steps:**

1. User clicks "Operations" in side nav → `/en/operations/route-summary`
2. Component loads route summary (or navigates to package search)
3. User enters tracking number (e.g., "1Z999AA10123456784")
4. User selects location code (e.g., "0001")
5. Component calls `DataService.getPackageDetailsById(trackingNumber, locationCode)`
6. Loading modal shown (`commonUtils.updateLoadingModal(true)`)
7. API call: `GET /gpdwebrdf/package-management/package-inquiry?locationCode=0001&trackingNumber=1Z999AA10123456784`
8. Response: Package details (origin, destination, status, weight, etc.)
9. UI displays package card with details
10. User clicks "View History"
11. Component calls `DataService.getPackageHistory(trackingNumber, locationCode)`
12. API call: `GET /gpdwebrdf/package-management/package-history?locationCode=0001&trackingNumber=1Z999AA10123456784`
13. Response: Array of tracking events (scanned at hub, out for delivery, delivered, etc.)
14. History rendered in timeline/table

**Data/State Changes:**

- `CommonUtils.showLoadingModal()` signal toggles
- Component local state: `packageDetails`, `packageHistory`
- No global state store (using RxJS subjects for component communication)

**Network Calls:**

1. `GET /package-management/package-inquiry`
   - Params: `locationCode`, `trackingNumber`
   - Response: `{ packageInfo, dimensions, weight, status, ... }`

2. `GET /package-management/package-history`
   - Params: `locationCode`, `trackingNumber`
   - Response: `{ events: [ { timestamp, location, status, ... } ] }`

**AuthN/AuthZ Checks:**

- Bearer token auto-added by interceptor
- 401 → MSAL refresh or re-login
- User role determines visible location codes (can only search in assigned location)

**Failure Paths:**

- Tracking number not found → 404 error
  - `ErrorhandleService.handleError()` maps to banner type
  - Shows: "Package not found" toast
- Invalid location code → 400 error
  - Same error handling
- Timeout (slow network) → May fail silently if no timeout config found (Needs confirmation)

**Observability:**

- Loading modal displayed during fetch
- Success: Green banner "Package found" (if toasted)
- Error: Red banner with error message (e.g., "API_ERROR", "TABLE_DATA_ERROR")
- Check network tab: `package-inquiry` and `package-history` calls

**Code Pointers:**

- `src/app/core/services/data/data.service.ts` - package API client
- `src/app/components/operations/route-summary/` or similar - package search UI
- `src/app/core/services/error-handling/error-handle/errorhandle.service.ts` - error mapping
- `src/app/components/banner/banner.component.ts` - toast display

---

### Flow 3: File Upload (Batch Operations)

**User Goal:** Operations manager uploads a CSV of package updates (delivery confirmations, route changes)

**Steps:**

1. User navigates to `/en/file-upload` (FileUploadPageComponent)
2. Component auto-opens dialog (FileUploadComponent) on init
3. Dialog shows drag-and-drop zone
4. User drops or browses for CSV file (max size? → Needs confirmation)
5. Component validates file type (should be CSV)
6. User confirms upload → `prepareFile()` called
7. `SummaryService.uploadFile(file, locationCode)` called
8. HTTP POST: multipart/form-data with file
   - URL: `POST /gpdwebrdf/gpd-file-upload/`
   - Body: FormData { file, locationCode, timestamp?, ... }
9. Loading modal shown, progress bar updates (0% → 100%)
10. Response: `{ status: "SUCCESS", acceptedPackages, rejectedPackages, message, ... }`
11. Dialog shows success summary (e.g., "1,234 packages accepted, 5 rejected")
12. User clicks "Close" → Dialog closes, route redirects to `/en/home`

**Data/State Changes:**

- `commonUtils.fileUploadResponse` populated with response details
- `commonUtils.bannerType()` set to `BANNER_TYPE.FILE_UPLOAD_SUCCESSFUL` or error type
- File upload progress tracked in component state

**Network Calls:**

1. `POST /gpd-file-upload/`
   - Headers: `Authorization: Bearer <token>`, `Content-Type: multipart/form-data`
   - Body: FormData { file: File, locationCode: string, ... }
   - Response: `{ status, acceptedPackages, rejectedPackages, message, ... }`

**AuthN/AuthZ Checks:**

- Bearer token required
- 403 → User role does not have file upload permission
- 401 → Token expired, refresh + retry

**Failure Paths:**

- Invalid file format → 400 error, "Invalid CSV format"
- File too large → 413 error (handled by server)
- Network timeout → Promise reject, show "Upload failed" banner
- Partial success → Response shows mix of accepted/rejected → Display detailed message

**Observability:**

- Progress bar in upload dialog (0-100%)
- Success/error banner on completion
- Browser network tab: `POST /gpd-file-upload/`, check response body for rejected items
- File upload response logged in console (if debugged)

**Code Pointers:**

- `src/app/components/file-upload-page/file-upload-page.component.ts` - routing component
- `src/app/components/operations/shared/file-upload/file-upload.component.ts` - upload dialog UI & logic
- `src/app/core/services/operations/summary/summary.service.ts` - upload API client
- `src/app/core/utils/common/common.utils.ts` - loading modal, banner updates

---

### Flow 4: Admin User Management

**User Goal:** Admin edits user roles and location assignments

**Steps:**

1. User (admin role) navigates to `/en/admin/user-admin`
2. Component loads via `UserService.getAllUsers(locationCode?)`
3. Table displays all users (filtered by location if provided)
4. Admin clicks "Edit" on a user row
5. Modal dialog opens (EditUserModalComponent) with user pre-filled
6. Admin changes user.role dropdown (e.g., USER → ADMIN)
7. Admin changes user.locationCode assignment
8. Admin clicks "Save"
9. Component calls `UserService.updateUser(userId, updatedUser)`
10. API call: `PUT /user-management/update-user`
    - Body: `{ userId, role, locationCode, ... }`
11. Response: Updated user object
12. Table reloads with fresh data
13. Success banner shown: "User updated successfully"

**Data/State Changes:**

- UserService.currentUserSubject$ NOT updated (unless editing self)
- Local component state: `usersTable` updated with new data
- Modal closes

**Network Calls:**

1. `GET /user-management/get-users` (optional locationCode param)
   - Response: `{ users: [ { userId, userName, role, location, ... } ] }`

2. `PUT /user-management/update-user`
   - Body: `{ userId, role, locationCode, email?, ... }`
   - Response: `{ userId, ... }` (updated user)

**AuthN/AuthZ Checks:**

- Only ADMIN role can access `/admin/user-admin` (should be route-guarded)
- 403 error if non-admin tries to call PUT
- Token must have admin scope

**Failure Paths:**

- 409 Conflict → User already assigned to different location
  - Show modal: "This user is already assigned. Confirm override?"
- 400 Bad Request → Invalid role enum
  - Show validation error in form
- 401 Unauthorized → Token expired or insufficient scope
  - Re-authenticate

**Observability:**

- User table loads with data
- Loading modal during PUT request
- Success/error banner on completion
- Network tab: `GET /get-users`, `PUT /update-user`

**Code Pointers:**

- `src/app/components/admin/admin.module.ts` - module declarations
- `src/app/components/admin/user-admin/` - user admin component (if exists)
- `src/app/core/services/user/user.service.ts` - CRUD operations
- `src/app/core/models/admin/` - User DTO interfaces

---

### Flow 5: Reports Generation & Download

**User Goal:** Manager generates a route summary report and exports to PDF

**Steps:**

1. User clicks "Reports" → `/en/reports`
2. ReportsComponent loads with filter options (date range, location, report type)
3. User selects "Route Summary" report, date range, location
4. User clicks "Generate Report"
5. Component calls `ReportsService.generateReport(reportType, filters)`
6. API call: `POST /reports-management/generate-report` or similar
7. Loading modal shown
8. Response: Report data (array of rows with route details)
9. Component renders table view
10. User clicks "Export to PDF"
11. Component calls `CommonUtils.convertBase64toPdf(base64Data, 'Route_Summary')`
    - OR: API returns PDF blob directly
12. Browser downloads file: `Route_Summary_<timestamp>.pdf`

**Data/State Changes:**

- Component state: `reportData` (array of objects)
- `CommonUtils.showLoadingModal()` toggles
- No global state changes

**Network Calls:**

1. `POST /reports-management/generate-report`
   - Body: `{ reportType, locationCode, dateFrom, dateTo, ... }`
   - Response: Either JSON data or PDF blob
   - Response Type: `'json'` or `'blob'` (depends on API)

**AuthN/AuthZ Checks:**

- User role must include report permission (check `Reports` enum)
- 403 → User cannot generate this report type
- Bearer token auto-added

**Failure Paths:**

- No data for filters → 404 or empty response
  - Show: "No data found for selected criteria"
- Report generation timeout → Async job? Check if backend returns job ID to poll
- File size too large → Download may fail in browser
  - Implement chunked download or pagination

**Observability:**

- Loading modal + progress (if backend supports server-sent events)
- Table or PDF preview renders on success
- Success banner: "Report generated successfully"
- Error banner if generation fails
- Network tab: `POST /generate-report`, check response type & size

**Code Pointers:**

- `src/app/components/reports/` - reports feature module
- `src/app/core/services/reports/` - reports API client (Needs confirmation if exists)
- `src/app/core/utils/common/common.utils.ts` - PDF export utilities (`convertBase64toPdf()`)
- `src/app/components/banner/banner.component.ts` - result notifications

---

## 🔌 API Integration & Data Contracts

### HTTP Client Pattern

**File:** `src/app/core/auth/outgoing.interceptor.ts`

```typescript
// All outgoing HTTP requests go through this interceptor
export class OutgoingInterceptor implements HttpInterceptor {
  intercept(request, next) {
    // 1. Acquire token from MSAL
    return authService.acquireToken(request, scope, next).pipe(
      switchMap((result: AuthenticationResult) => {
        // 2. Clone request with Bearer token
        const headers = request.headers.set("Authorization", `Bearer ${result.accessToken}`);
        const requestClone = request.clone({ headers });
        // 3. Send request
        return next.handle(requestClone);
      }),
    );
  }
}
```

### Service Pattern

**Example:** `src/app/core/services/user/user.service.ts`

```typescript
@Injectable({ providedIn: "root" })
export class UserService {
  baseUrl = environment.apiUrl.concat("");

  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  // API call pattern:
  getUser(): Observable<GetUser> {
    this.commonUtils.updateLoadingModal(true); // Show spinner
    return this.http.get<GetUser>(this.baseUrl.concat("")).pipe(
      take(1), // Complete after 1 emission
      catchError((error) =>
        this.errorHandler.handleError<GetUser>(
          error,
          error.status,
          "User Service: Get User",
          BANNER_TYPE.USER_FETCH_ERROR, // Toast type
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false); // Hide spinner
      }),
    );
  }
}
```

### Error Handling

**File:** `src/app/core/services/error-handling/error-handle/errorhandle.service.ts`

```typescript
// Error status mapping
handleError<T>(
  errorResponse: HttpErrorResponse,
  code: number,
  operation: string,
  bannerMessage: BANNER_TYPE
): Observable<T> {
  switch (code) {
    case 400: this.check400Status(errorResponse, bannerMessage)  // Validation error
    case 401: bannerType = BANNER_TYPE.API_UNAUTHORIZED  // Re-auth needed
    case 403: bannerType = BANNER_TYPE.API_FORBIDDEN     // Permission denied
    case 404: bannerType = BANNER_TYPE.API_NOT_FOUND     // Resource not found
    case 500: bannerType = BANNER_TYPE.API_ERROR         // Server error
    case 503: bannerType = BANNER_TYPE.API_ERROR         // Service unavailable
  }
  commonUtils.updateBannerType(bannerMessage)  // Show toast
  return of(result as T)  // Return empty result, let app continue
}
```

**Error Banner Component:** `src/app/components/banner/banner.component.ts`

- Displays error/success messages as toast notifications
- Auto-closes or user-dismissed
- Maps error codes to user-friendly messages

### API Response Types

**Common Response DTO Pattern:**

```typescript
// src/app/core/models/common/api.common.model.ts
interface ApiResponse<T> {
  response?: T;
  error?: {
    code: number;
    message: string;
  };
}

// Example: User response
interface GetUser extends ApiResponse<UserAdmin> {
  response: {
    userId: string;
    userName: string;
    role: UserRoles;
    location: string;
    defaultLanguage: string;
  };
}
```

### API Endpoints (Discovered from Code)

| Endpoint                              | Method | Purpose                   | Parameters                           | Response              |
| ------------------------------------- | ------ | ------------------------- | ------------------------------------ | --------------------- |
| `/user-management/get-user`           | GET    | Current user profile      | —                                    | UserAdmin             |
| `/user-management/get-users`          | GET    | All users (filtered)      | locationCode?                        | GetAllUsers[]         |
| `/user-management/update-user`        | PUT    | Update user role/location | userId, role, location               | UserAdmin             |
| `/package-management/package-inquiry` | GET    | Package tracking details  | locationCode, trackingNumber         | GetPackageInquiryBody |
| `/package-management/package-history` | GET    | Package event history     | locationCode, trackingNumber         | GetPackageHistoryBody |
| `/operations-management/routesummary` | GET    | Route summaries           | locationCode, planDate               | RouteSummaryResponse  |
| `/operations-management/routedetails` | GET    | Route details/stops       | locationCode, dateFrom, dateTo, loop | RouteDetailsResponse  |
| `/gpd-file-upload/`                   | POST   | Upload batch file (CSV)   | FormData { file, locationCode }      | FileUploadResponse    |
| `/admin-management/adl`               | GET    | Access points             | locationCode                         | GetAllAdlDetails      |
| `/admin-management/adl/{id}`          | PUT    | Update access point       | adlId, adlDetails                    | AdlDetail             |

### Retry & Timeout Strategy

**Current Implementation (Needs confirmation):**

- No explicit retry logic found in code
- No timeout config found (Needs confirmation)
- MSAL handles token refresh automatically
- Services use `take(1)` to complete after first emission
- Error handler returns empty result instead of rethrowing

**Recommendation:**

- Add exponential backoff retry for 5xx errors
- Add request timeout (30-60 seconds)
- Implement circuit breaker for failing endpoints

### CORS & CSP

**index.html CSP:**

```html

```

→ Only these domains allowed for API calls

---

## ⚙️ Configuration, Environments & Secrets

### Environment Files

```
src/environments/
├── environment.ts                # Default (development)
├── environment.development.ts    # Dev (Genesis internal)
├── environment.uat.ts            # UAT environment
└── environment.production.ts     # Production
```

### Environment Variables

**development.ts:**

```typescript
export const environment = {
  production: false,
  B2E_clientId: "3ab9eff5-5a2d-4ee3-a01a-31b22baa750d", // Azure AD app ID
  B2E_scope: ["openid", "profile", "api://3ab9eff5-5a2d-4ee3-a01a-31b22baa750d/app_access"],
  redirectURI: "/",
  apiUrl: "https://genesis.inside.ams1907.com/gpd/web/v2/",
  fileUploadUrl: "https://genesis.inside.ams1907.com/v2/gpd-file-upload/",
};
```

**production.ts:**

```typescript
export const environment = {
  production: true,
  B2E_clientId: "4bf13fc2-fd5a-4b25-8feb-4468998a985f", // Different app ID
  B2E_scope: ["openid", "profile", "api://4bf13fc2-fd5a-4b25-8feb-4468998a985f/app_access"],
  redirectURI: "",
  apiUrl: "",
  fileUploadUrl: "gpd-file-upload/",
};
```

### Build-Time Environment Selection

**angular.json:**

```json
"configurations": {
  "development": { "fileReplacements": [{ "replace": "src/environments/environment.ts", "with": "src/environments/environment.development.ts" }] },
  "production": { "fileReplacements": [...] },
  "user-acceptance-testing": { "fileReplacements": [...] }
}
```

**Usage:**

```bash
npm run build                               # Uses environment.ts
npx ng build --configuration=production    # Uses environment.production.ts
npx ng build --configuration=user-acceptance-testing  # Uses environment.uat.ts
```

### Secrets Handling

**⚠️ DO NOT COMMIT:**

- Azure AD B2C credentials (already in env files, assume CI/CD secret injection)
- API tokens or API keys
- Database connection strings
- Private certificates

**Assumptions:**

- Build artifacts do NOT contain secrets
- Secrets injected via environment variables or CI/CD at runtime (Jenkins)
- Token storage uses sessionStorage (cleared on browser close)

**MSAL Token Storage:**

```
sessionStorage:
  msal.idtoken.cache.{clientId}
  msal.accesstoken.cache.{clientId}
  msal.refreshtoken.cache.{clientId}  # May not be in browser
```

### Internationalization (i18n) Config

**Supported Languages:**

- English (en)
- French (fr)
- German (de)
- Spanish (es)
- Turkish (tr)
- Chinese (zh)

**angular.json i18n config:**

```json
"i18n": {
  "sourceLocale": "en",
  "locales": {
    "fr": { "translation": "src/locale/messages.fr.json", "baseHref": "fr/" },
    "de": { ... },
    ...
  }
}
```

**User Language Selection:**

- On first login: App checks `user.defaultLanguage` (from API)
- If set to "fr" and current route is `/en/home` → redirect to `/fr/home`
- Language persisted in user profile (server-side)

**File:** `src/app/locale.config.ts`

```typescript
export const currentLocale = signal<string>("en"); // Current locale signal
```

### Feature Flags

**Needs confirmation:** No explicit feature flag system found in code.

- All features appear to be role-based access (via route/menu rendering)
- May be server-side configuration (API returns feature list per user)

---

## 🔒 Security Considerations

### Token Storage Risks

| Storage                  | Pros                                                                | Cons                                                            | Verdict                           |
| ------------------------ | ------------------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------- |
| sessionStorage (Current) | Clears on tab close, not vulnerable to XSS if inline script blocked | Vulnerable to XSS if CSP not strict, not persistent across tabs | ✅ Used (acceptable with CSP)     |
| localStorage             | Persistent, same-origin                                             | Vulnerable to XSS, not cleared on logout                        | ❌ Avoid                          |
| In-memory                | Not persisted to disk                                               | Lost on refresh, no XSS risk                                    | ⚠️ Consider for session-only apps |

**Current:** sessionStorage + CSP restrictive policy → ✅ Reasonable

### XSS/CSRF Protections

**XSS Prevention:**

1. **Content Security Policy (CSP)** - index.html
   - Disallows inline scripts (`script-src 'self'`)
   - Disallows `eval()`
   - Restricts connect-src to known domains
   - ✅ Implemented

2. **Angular Sanitization**
   - Angular's template binding auto-escapes HTML
   - Use `DomSanitizer.sanitize()` for user content
   - ⚠️ Verify all user content is sanitized (check components)

3. **No `innerHTML` Assignments**
   - Risky pattern; use Angular's template interpolation
   - ⚠️ Check for `[innerHTML]` bindings (potentially unsafe)

**CSRF Protection:**

- Angular's `HttpClient` auto-adds CSRF tokens (if backend provides via cookie or header)
- ⚠️ Verify backend CSRF config (Needs confirmation)

### CORS Expectations

**index.html CSP restricts to:**

```
https://login.microsoftonline.com/e7520e4d-d5a0-488d-9e9f-949faae7dce8/
https://upsb2c.b2clogin.com/upsb2c.onmicrosoft.com/

https://genesis.inside.ams1907.com
```

**API Gateway should:**

- Allow requests from app domains only
- Return `Access-Control-Allow-Origin` header
- Restrict methods to GET, POST, PUT (no DELETE if not needed)

### PII Handling

**PII Visible in Code:**

- User IDs, names, locations in API responses
- Tracking numbers (package identifiers)
- Email addresses (in user admin)

**Recommendations:**

- ✅ Avoid logging PII to browser console (use error handler)
- ✅ Do NOT pass PII in URL query params (use POST body)
- ⚠️ Review PDF/Excel exports (ensure PII redacted if exported for non-authorized users)
- ⚠️ Ensure logs to server do NOT contain sensitive data

**Current Logging:**

```typescript
console.error(errorResponse); // May contain error.error details with PII
// Recommendation: Log only error code, not full body
```

### Dependency Security

**High-Risk Dependencies to Monitor:**

- `@azure/msal-*` (auth critical)
- `rxjs` (core library)
- `@angular/*` (framework)
- `jspdf`, `jspdf-autotable` (PDF generation)

**Scanning:**

```bash
npm audit                   # Check for known CVEs
npm audit fix               # Auto-fix if possible
npm audit fix --force       # Force fixes (may break compat)
```

**CI/CD Integration:**

- Jenkins Jenkinsfile mentions `sonar-scanner` → SonarQube code scan (may include dependency check)
- ⚠️ Needs confirmation: Is SonarQube scanning for CVEs?

### Reverse Proxy / Gateway Security Assumptions

**Assumed at API Gateway (``):**

- ✅ TLS termination (HTTPS)
- ✅ Token validation (401/403 enforcement)
- ✅ Rate limiting
- ✅ CORS headers set correctly
- ✅ WAF rules (protect against injection, XXE, etc.)
- ⚠️ Verify: mTLS between gateway and backend services (client certificate validation)
- ⚠️ Verify: Request logging/audit trail (for compliance)

---

## 📦 Code Updates & Release Process

### Repository Workflow

```
main (production-ready)
  ↑
  ├─ feature/JIRA-123 (developer branch)
  │   ├─ Implement feature
  │   ├─ Local tests pass
  │   ├─ Code review ready
  │   └─ Create PR to main (or release branch)
  │
  ├─ bugfix/JIRA-456 (bug fix branch)
  │   └─ [similar flow]
  │
  └─ release/v1.2.0 (release branch)
      ├─ Version bump
      ├─ Changelog update
      └─ Merge to main + tag
```

### CI/CD Pipeline (Jenkins)

**File:** `Jenkinsfile` (Windows PowerShell)

**Stages (Current):**

1. **Checkout** - Clone repo from Azure DevOps
2. **Package Restore** - `npm install`
3. **Run Unit Test** (commented out)
   - `ng test --watch=false --browsers=ChromeHeadless --code-coverage`
4. **SonarQube Scan** (commented out)
   - `sonar-scanner` (SAST code quality)
5. **Build for Production**
   - `npx ng build --configuration=production`
   - Output: `dist/tundra-angular/`
6. **Deploy to Production**
   - Copy `dist/` to `S:\` (production file share)
   - Copy `web.config` (IIS config)
   - Copy Akamai cache sync marker

**⚠️ Current Issues:**

- Tests are commented out → No automated test coverage validation
- SonarQube is commented out → No code quality gates
- Manual approval gates commented out
- Multi-environment deploys (dev, UAT) commented out

### Build Commands

```bash
# Development build (source maps, unoptimized)
npx ng build --configuration=development

# Production build (optimized, AOT, tree-shake)
npx ng build --configuration=production

# Output directory
dist/tundra-angular/
  ├── index.html
  ├── main-ABC123.js  (bundled app code, minified)
  ├── polyfills-XYZ.js
  ├── styles-DEF456.css
  └── assets/
      └── [SVGs, images, locale files]
```

### Testing Strategy

**Unit Tests:**

```bash
npm test                    # Watch mode
npm run test-coverage       # Generate coverage report
```

**Framework:** Jasmine + Karma

- Test files: `*.spec.ts` (Needs confirmation on coverage)
- Run in Chrome headless for CI/CD

**Test File Locations (Expected):**

- `src/app/**/*.spec.ts`
- `src/app/core/**/*.spec.ts`

**⚠️ Needs Confirmation:**

- What is current unit test coverage %?
- E2E tests set up? (Protractor deprecated, recommend Cypress/Playwright)

**Integration Tests:**

- Needs confirmation if any integration tests exist
- Recommend: Mock HTTP calls, test service methods in isolation

---

## ✅ Safe Change Checklist

### For All Changes

- [ ] Create feature branch from `main`
- [ ] Commit message: `[JIRA-123] Short description` (link to ticket)
- [ ] Run `npm run fixup-code` (Prettier + ESLint auto-fix)
- [ ] Run `npm test` (all tests pass)
- [ ] Run `npm run lint` (no ESLint errors)
- [ ] No console errors/warnings in browser dev tools
- [ ] Check network tab for failed requests

### For UI / Component Changes

- [ ] ✅ Component implements `OnDestroy`, unsubscribes from Observables
- [ ] ✅ Use `takeUntilDestroyed(destroyRef)` for subscriptions (prevents memory leaks)
- [ ] ✅ No `innerHTML` bindings (use template interpolation)
- [ ] ✅ All async pipes properly handled in template
- [ ] ✅ Accessibility: test with keyboard navigation, screen readers
- [ ] ✅ Responsive: test on mobile, tablet, desktop
- [ ] ✅ No hardcoded labels (use translation constants or i18n)

### For API Integration Changes

- [ ] ✅ Add Bearer token handling (auto-added by interceptor)
- [ ] ✅ Handle 401/403/404 errors (test unhappy path)
- [ ] ✅ Show loading modal during fetch
- [ ] ✅ Display error banner on failure (map error code to user message)
- [ ] ✅ Test timeout scenario (slow network)
- [ ] ✅ Use `catchError()` and `finalize()` operators
- [ ] ✅ No PII in browser console logs

### For Authentication Changes

- [ ] ✅ Test login flow (valid credentials, invalid credentials)
- [ ] ✅ Test token refresh (wait 50+ min, make API call)
- [ ] ✅ Test logout (session cleared, redirected to login)
- [ ] ✅ Test password reset flow (if applicable)
- [ ] ✅ Check MSAL token in sessionStorage after login
- [ ] ✅ Verify CSP allows new auth domains (if adding new auth provider)

### For Route Changes

- [ ] ✅ Route has `canMatch` guard (e.g., `EntryGuard`)
- [ ] ✅ Route is under language prefix (e.g., `/:language/admin/...`)
- [ ] ✅ Child routes lazy-loaded when possible
- [ ] ✅ 404 route redirects to home (catch-all `**`)
- [ ] ✅ Test navigation both programmatically and via UI

### For Shared Component Changes

- [ ] ✅ Component is generic, reusable, not feature-specific
- [ ] ✅ Input/Output properties clearly documented
- [ ] ✅ No side effects (e.g., API calls in component init)
- [ ] ✅ Unit test includes edge cases

### For State Management Changes

- [ ] ✅ No Redux/NgRx → use RxJS Subjects/BehaviorSubjects if needed
- [ ] ✅ Unsubscribe to prevent memory leaks
- [ ] ✅ Use `take(1)` for one-off emissions
- [ ] ✅ Document why state is needed (comments in code)

### Before Committing

```bash
git status                       # Review changes
git diff <file>                  # Review each file
npm run lint -- --fix            # Auto-fix linting
npm test                         # Run tests
npm start                        # Manual testing in browser
# ... test feature manually ...
git add .
git commit -m "[JIRA-123] Feature description"
git push origin feature/JIRA-123
# Create PR on Azure DevOps
```

### Code Review Checklist (For Reviewer)

- [ ] Changes aligned with JIRA ticket description
- [ ] No hardcoded secrets or PII
- [ ] Error handling properly implemented
- [ ] No console.log() statements (use proper error handler)
- [ ] No deprecated Angular APIs used
- [ ] TypeScript strict mode compliance
- [ ] Unit tests included for new logic
- [ ] No breaking changes to shared services/components (if so, backwards compat plan needed)

---

## 📚 Operational Runbook

### Blank Screen at Startup

**Symptom:** Browser shows blank page, no errors in console

**Diagnosis:**

1. Open DevTools (F12) → Console tab
   - Any error messages?
   - Red/yellow warnings?

2. Check Network tab
   - Did `index.html` load? (Status 200)
   - Did `main-*.js` load? (Status 200)
   - Any failed requests?

3. Check Application tab → sessionStorage
   - Is `msal.idtoken.cache.*` present? (Indicates login attempted)

**Solutions:**

- **If 404 on main-\*.js:**
  - Build artifact missing or deployed incorrectly
  - Check Jenkins build log: did `npm run build` succeed?
  - Check deployment: did files copy to production server?

- **If msal cache empty:**
  - User not logged in; app should redirect to `/login`
  - Check if redirect is happening (check Network tab for Location header)

- **If CSP error in console:**
  - Script/resource blocked by Content Security Policy
  - Review CSP directives in index.html
  - Ensure connect-src includes the API domain

- **If ReferenceError (Angular not loaded):**
  - Zone.js or polyfills failed to load
  - Check browser compatibility (IE11? Use polyfills)
  - Try hard refresh: `Ctrl+Shift+Del` (Windows) to clear cache

### Authentication Loop (Infinite Redirect)

**Symptom:** User keeps getting redirected to login, even after entering credentials

**Diagnosis:**

1. Check browser sessionStorage
   - `msal.interaction.status` should be "interaction_in_progress" during login
   - After login, should have `msal.idtoken.cache.*` and `msal.accesstoken.cache.*`

2. Check browser Network tab
   - Is `/token` POST succeeding? (Status 200)
   - Is `get-user` API call being made? (Status 401?)

3. Check if token contains required scopes
   - Token should include `api://B2E_clientId/app_access` scope

**Solutions:**

- **401 from get-user API:**
  - Token doesn't have required scope
  - Check `B2E_scope` in environment config matches Azure AD app permission
  - User may not be provisioned in backend (check with SRE)
  - Try logging out, clear sessionStorage, log back in

- **AADB2C90118 error (password reset):**
  - User triggered password reset policy
  - App redirects to password reset flow automatically
  - If stuck, check Azure AD B2C password policy settings

- **MSAL interaction.status stuck:**
  - Remove `sessionStorage.getItem('msal.interaction.status')`
  - Refresh page and try again
  - May indicate race condition in MSAL library (report to Azure support if persists)

- **Redirect URI mismatch:**
  - Error from Azure AD: "The redirect URI does not match"
  - Check `environment.redirectURI` matches Azure AD app configuration
  - Production: should be `` or similar
  - Dev: should be `http://localhost:4200` or `/`

### 401 / 403 Errors

**Symptom:** API call returns 401 (Unauthorized) or 403 (Forbidden)

**Diagnosis:**

1. Check error details in browser Network tab
   - Response body may contain `error.message` explaining why

2. Check token expiry
   - MSAL auto-refreshes within 300 seconds of expiry
   - If token very old (> 1 hour), may be expired in backend

3. Check user role/permissions
   - User may not have permission for this endpoint (403)

**Solutions:**

- **401 - Token Expired:**
  - MSAL should auto-refresh
  - If not: logout and re-login
  - Check browser sessionStorage for valid token

- **401 - Invalid Token:**
  - Clear sessionStorage: `sessionStorage.clear()`
  - Refresh page and re-login

- **403 - Insufficient Permission:**
  - User role does not have access to this resource
  - Contact SRE/Admin to assign proper role
  - Check user role in user profile (click user icon → settings)

- **403 - Token Scope Missing:**
  - Token doesn't include required API scope
  - Check environment.B2E_scope includes `api://B2E_clientId/app_access`
  - Re-login to get fresh token with correct scopes

### API Timeout / Slow Network

**Symptom:** Loading modal shows for 30+ seconds, then fails or times out

**Diagnosis:**

1. Check Network tab timing
   - Request started at: [time]
   - Response received at: [time]
   - How long did it take? (>30s = slow)

2. Check if server is responding
   - Is request showing as "Pending" forever?
   - Or is it completing but slowly?

3. Check user's network

**Solutions:**

- **If request hangs forever:**
  - Server may be down or request lost in network
  - Retry: Refresh page or click "Retry" button
  - Check service status dashboard (if available)

- **If request completes slowly (>10s):**
  - API may be overloaded (high traffic)
  - Or complex query (large result set)
  - Try again after a few minutes
  - If consistent, contact SRE to check backend metrics

- **If network is slow:**
  - App has no client-side retry logic (Needs confirmation)
  - User should re-retry or check connection

- **To add request timeout (code change):**
  - Add `.timeout(30000)` to RxJS pipe in service
  - Example: `.pipe(timeout(30000), catchError(...))`

### Error Banner Not Showing

**Symptom:** API call fails but no error message displayed to user

**Diagnosis:**

1. Check browser console (F12)
   - Any error messages?

2. Check Network tab
   - API call returned 4xx or 5xx?
   - Response contains error message?

3. Check if banner is hidden off-screen
   - Scroll to top of page
   - Check z-index in CSS

**Solutions:**

- **If response is success (200) but shows error:**
  - Unexpected API response format
  - Check response DTO type matches interface
  - May have null/undefined fields

- **If error-handler not called:**
  - Service may have different error handler
  - Check service `catchError()` operator
  - Some services may return empty result without showing banner

- **To debug:**
  - Add `tap((data) => console.log('Response:', data))` in service
  - Add `catchError((err) => { console.log('Error:', err); ... })`
  - Check browser console for details

### Build Failed (Jenkins)

**Symptom:** Jenkins build stage failed, artifact not deployed

**Diagnosis:**

1. Check Jenkins console output
   - Error message in build log?

2. Common failures:
   - `npm install` failed → dependency issue
   - `ng build` failed → TypeScript compilation error
   - Tests failed (if enabled)
   - SonarQube quality gate failed (if enabled)

**Solutions:**

- **npm install failed:**
  - Check npm registry is reachable
  - Check `package.json` for syntax errors
  - Try `npm cache clean --force` and retry
  - Check for incompatible dependency versions

- **ng build failed:**
  - `npx ng build --configuration=production` locally to reproduce
  - Fix TypeScript errors (type checking)
  - Check for deprecated APIs
  - Review console output for specific file/line number

- **Tests failed:**
  - Run `npm test` locally, fix failing tests
  - Common issues: async timing, mock data, unsubscribed observables

- **SonarQube gate failed:**
  - Review code coverage % (may be too low)
  - Fix critical code smells (security issues, code duplication)
  - May need to increase SonarQube quality threshold

### Configuration Issues

**Issue: API URL Not Correct**

- Check `src/environments/environment*.ts` for correct `apiUrl`
- Verify environment config selected during build: `ng build --configuration=production`
- Environment selection controlled by Jenkins Jenkinsfile

**Issue: Auth Redirect URI Not Matching**

- Check `redirectUri` in environment config
- Must match Azure AD app registration "Redirect URI"
- Example production: ``
- Example dev: `/`

**Issue: i18n Language Not Loading**

- Check browser URL includes language code (e.g., `/en/`, `/fr/`)
- Check `src/locale/messages.*.json` files exist
- Verify translation strings match component usage
- Check `angular.json` i18n configuration includes the language

---

## 🔍 Needs Confirmation

Below are items found in code that require validation or clarification:

### 1. HTTP Request Timeout

**Location:** `src/app/core/services/`
**Issue:** No timeout configured on HTTP requests. API calls may hang indefinitely on slow networks.
**Needs:** Confirm desired timeout (e.g., 30 seconds) and implement `.timeout()` operator in RxJS pipes.

### 2. Retry Logic

**Location:** `src/app/core/services/`, `src/app/core/auth/`
**Issue:** No exponential backoff or retry logic found for failed API calls.
**Needs:** Confirm if 5xx errors should be auto-retried (recommended: 3 retries with exponential backoff).

### 3. E2E Test Framework

**Location:** `angular.json`, `package.json`
**Issue:** E2E testing framework not set up (Protractor deprecated).
**Needs:** Confirm if Cypress or Playwright should be added for E2E tests, and what test coverage is required.

### 4. Feature Flags / Feature Toggle System

**Location:** Code-wide
**Issue:** No explicit feature flag mechanism found.
**Needs:** Confirm if feature flags should be implemented (e.g., for gradual rollouts, A/B testing).
**Workaround:** Currently using role-based access control; could extend with server-sent feature configuration.

### 5. Request Correlation IDs

**Location:** `src/app/core/auth/outgoing.interceptor.ts`
**Issue:** No correlation ID or request tracking ID added to requests.
**Needs:** Confirm if X-Correlation-ID header should be added for request tracing in logs.
**Recommendation:** Add UUID on each request for end-to-end observability.

### 6. Rate Limiting Handling

**Location:** API error handling
**Issue:** No specific handling for 429 (Too Many Requests) errors.
**Needs:** Confirm if rate limiting is implemented at gateway. If so, add backoff logic for 429 responses.

### 7. Backend API Documentation

**Location:** Needs external reference
**Issue:** API contract types inferred from code, but no OpenAPI/Swagger spec found.
**Needs:** Confirm if OpenAPI spec exists (e.g., for API versioning, deprecation).
**Current:** Using TypeScript interfaces (e.g., `GetPackageInquiryBody`, `UserAdmin`).

### 8. CSRF Token Handling

**Location:** HTTP layer
**Issue:** No explicit CSRF token handling found (Angular HttpClient should auto-handle via double-submit or header).
**Needs:** Confirm if backend CSRF protection is enabled and how tokens are passed (cookie vs. header).

### 9. Error Message Localization

**Location:** `src/app/components/banner/`, error services
**Issue:** Error messages are mapped to enum (e.g., `BANNER_TYPE.API_ERROR`) but not i18n translated.
**Needs:** Confirm if error messages should be translated to user's language.
**Workaround:** Currently showing generic error messages (e.g., "An error occurred").

### 10. Offline Support

**Location:** No service worker found
**Issue:** No offline caching or service worker for offline support.
**Needs:** Confirm if offline support is required (e.g., queue requests when offline, retry on reconnect).
**Recommendation:** Add @angular/service-worker for offline support.

### 11. Database Type & ORM

**Location:** Backend (not in frontend code)
**Issue:** Backend database type not visible from frontend.
**Needs:** Confirm if Oracle, SQL Server, PostgreSQL, etc. (for understanding data model complexity).

### 12. Deployment Architecture (Kubernetes vs. IIS)

**Location:** `Jenkinsfile`, `web.config`
**Issue:** Deployment copies to `S:\` (file share) and references `web.config` (IIS), not Docker/K8s.
**Needs:** Confirm deployment target (IIS on Windows server or cloud platform).

### 13. Browser Support

**Location:** `tsconfig.json` (target: ES2022), `polyfills.ts`
**Issue:** Target ES2022 suggests modern browsers only.
**Needs:** Confirm if IE11 support needed (if yes, need additional polyfills).

### 14. Accessibility (A11y) Testing

**Location:** Components
**Issue:** No axe-core or accessibility testing library found.
**Needs:** Confirm if WCAG 2.1 AA compliance required and add automated a11y testing.

### 15. Annual Penetration Testing

**Location:** N/A
**Issue:** No evidence of security testing in repo.
**Needs:** Confirm if annual pen testing or bug bounty program exists.
**Recommendation:** Include security headers audit (CSP, X-Frame-Options, X-Content-Type-Options, etc.).

### 16. Sensitive Data Redaction in Logs

**Location:** Error handler, console.error()
**Issue:** Full error objects logged, may contain sensitive data.
**Needs:** Implement log redaction for PII (email, phone, tracking numbers).

### 17. Analytics / Telemetry

**Location:** No telemetry integration found
**Issue:** No Google Analytics, Application Insights, or custom telemetry.
**Needs:** Confirm if usage analytics required (e.g., page views, feature adoption, error rates).

### 18. API Versioning Strategy

**Location:** `environment*.ts` shows versioning in URLs
**Issue:** API URLs include version path (e.g., `/v2/`), but no backward compatibility strategy visible.
**Needs:** Confirm API versioning approach (URL path, header, or query param versioning).

---

## 📖 Quick Reference: Common Tasks

### Add a New Feature Component

1. Generate component: `ng generate component components/my-feature/my-feature`
2. Add route to `app.routing.module.ts`
3. Import services needed (inject() pattern)
4. Handle API calls with error catching and loading modal
5. Add tests: `my-feature.component.spec.ts`
6. Run tests locally: `npm test`

### Add a New API Service

1. Create service: `ng generate service core/services/my-feature/my-feature`
2. Use HttpClient to make API calls
3. Add error handling with `catchError()` and error-handler service
4. Add loading modal management
5. Return Observables (no manual subscriptions)
6. Inject into component and subscribe with `takeUntilDestroyed()`

### Debug Auth Issues

1. Check sessionStorage: `sessionStorage.getItem('msal.idtoken.cache.*')`
2. Decode JWT token: paste into `jwt.io`
3. Check token scopes: should include `api://B2E_clientId/app_access`
4. Check token expiry: `exp` claim in token
5. Check redirectURI matches Azure AD config

### Deploy to Production

```bash
# 1. Create release branch
git checkout -b release/v1.2.3
# 2. Update version in package.json
# 3. Update CHANGELOG
# 4. Commit: git commit -m "Release v1.2.3"
# 5. Tag: git tag v1.2.3
# 6. Push & trigger Jenkins build
git push origin release/v1.2.3 && git push origin v1.2.3
# Jenkins will build and deploy to production
```

### Local Development Troubleshooting

```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install

# Clear Angular cache
rm -r .angular/cache

# Clear npm cache
npm cache clean --force

# Hard refresh browser
Ctrl+Shift+Del (Windows) or Cmd+Shift+Del (Mac)

# Check for TypeScript errors
npx ng build --configuration=production

# Run linter
npm run lint
```

---

## 📞 Support & Escalation

### Common Escalation Points

| Issue                                   | Owner               | Escalation                                         |
| --------------------------------------- | ------------------- | -------------------------------------------------- |
| Frontend bug (blank screen, nav broken) | Frontend team       | Create BUG in Azure Board                          |
| API call failing with 5xx               | Backend/SRE team    | Check status page, then escalate to SRE            |
| User cannot login (auth issue)          | Azure AD team / SRE | Contact Azure support or Identity team             |
| Performance degradation                 | SRE / DevOps        | Check metrics dashboard, auto-scale if needed      |
| Security vulnerability                  | Security team       | Create SECURITY.md incident, do not commit details |
| Data loss / corruption                  | DBA / Backend       | Backend Team investigation required                |

### Useful Links

- [Angular Documentation](https://angular.io/docs)
- [Azure MSAL Angular](https://github.com/AzureAD/microsoft-authentication-library-for-js/tree/dev/lib/msal-angular)
- [Material Design](https://material.angular.io/)
- [RxJS Documentation](https://rxjs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Angular Security Guide](https://angular.io/guide/security)

---

**Last Updated:** March 2026  
**Angular Version:** 20.3.1  
**Node Version:** 24.6.0+  
**Contributors:** Frontend Architecture Team
