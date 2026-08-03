# Coverly — Insurance Management Platform

<p align="center">
  <img src="public/visuals/16x9/hero-family-protection-16x9.png" alt="Coverly - Insurance Management Platform" width="850"/>
</p>

<p align="center">
  <strong>A full-stack, multi-role insurance management platform</strong><br/>
  Built with Next.js 16, TypeScript, Tailwind CSS v4, Prisma (SQLite), and JWT authentication.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" alt="Next.js 16"/>
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwind-css" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Prisma-6.x-2D3748?style=flat-square&logo=prisma" alt="Prisma"/>
  <img src="https://img.shields.io/badge/Auth-JWT/Cookies-FF6B35?style=flat-square" alt="JWT Auth"/>
  <img src="https://img.shields.io/badge/Database-SQLite-003B57?style=flat-square&logo=sqlite" alt="SQLite"/>
</p>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Demo Accounts](#-demo-accounts)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Authentication Flow](#-authentication-flow)
- [Features by Role](#-features-by-role)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [UI Component Library](#-ui-component-library)
- [Visual Assets](#-visual-assets)
- [Development Timeline](#-development-timeline)
- [Feature Matrix](#-feature-matrix)

---

## 🚀 Overview

Coverly is a comprehensive insurance management platform featuring **three role-based dashboards**, a public marketing site, and a shared component library.

| For | What you get |
|-----|--------------|
| **👤 Customers** | View policies, file claims, make payments, upload documents |
| **🧑‍💼 Agents** | Manage customers, create policies, review & approve claims |
| **👑 Admins** | Oversee metrics, manage employees, generate reports |
| **🌐 Visitors** | Marketing site, policy catalog, contact form, FAQ |

---

## 🔑 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| 👑 **Admin** | `admin@coverly.demo` | `password123` |
| 🧑‍💼 **Agent** | `agent@coverly.demo` | `password123` |
| 👤 **Customer** | `customer@coverly.demo` | `password123` |

> Quick-fill buttons on the login page for one-click demo access.

---

## 🛠 Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Framework** | Next.js (App Router) | 16 | Full-stack React framework with SSR, API routes, middleware |
| **Language** | TypeScript | 5.x | Type-safe development throughout |
| **Styling** | Tailwind CSS | v4 | Utility-first CSS with custom design system |
| **ORM** | Prisma | 6.x | Type-safe database access & migrations |
| **Database** | PostgreSQL | 16 | Managed via Neon (free tier), Prisma migrations |
| **Storage** | Vercel Blob | — | Production file uploads (local `public/uploads` in dev) |
| **Auth** | JWT + bcrypt | — | httpOnly cookies, password hashing |
| **Charts** | Recharts | — | Responsive SVG charts (bar, pie, line) |
| **Icons** | Lucide React | — | Consistent iconography throughout |

---

## 🏗 Architecture

```mermaid
graph TB
    subgraph "Client Browser"
        A[Next.js App Router]
    end

    subgraph "Middleware Layer"
        B["proxy.ts<br/>(Auth Check + RBAC)"]
    end

    subgraph "Public Routes"
        C["(marketing)/<br/>Landing, About, FAQ, Policies"]
        D["(auth)/<br/>Login, Signup, Forgot Password"]
    end

    subgraph "Protected Routes"
        E["(dashboard)/customer<br/>Policies, Claims, Payments"]
        F["(dashboard)/agent<br/>Customers, Policies, Claims"]
        G["(dashboard)/admin<br/>Reports, Employees, Audit"]
    end

    subgraph "API Layer"
        H["/api/auth/*"]
        I["/api/policies/*"]
        J["/api/claims/*"]
        K["/api/payments/*"]
        L["/api/documents/*"]
        M["/api/search/*"]
        N["/api/reports/*"]
    end

    subgraph "Data Layer"
        O[Prisma ORM]
        P[(SQLite Database)]
    end

    A --> B
    B -- "unauthenticated" --> D
    B -- "authenticated + role" --> E
    B -- "authenticated + role" --> F
    B -- "authenticated + role" --> G
    B -- "public access" --> C

    E --> H & I & J & K & L & M
    F --> H & I & J & L & M
    G --> H & I & J & L & M & N

    H & I & J & K & L & M & N --> O
    O --> P
```

### Request Lifecycle

```mermaid
sequenceDiagram
    participant U as User Browser
    participant M as Middleware (proxy.ts)
    participant R as API Route
    participant A as Auth Lib
    participant D as Database

    U->>M: Request /dashboard/policies
    M->>M: Check JWT cookie
    alt No valid cookie
        M-->>U: Redirect to /login
    else Valid cookie
        M->>M: Check role permissions
        alt Wrong role
            M-->>U: 403 Forbidden
        else Correct role
            U->>R: GET /api/policies
            R->>A: Verify JWT
            A-->>R: User payload
            R->>D: Prisma query
            D-->>R: Policy records
            R-->>U: JSON response
        end
    end
```

---

## 🔐 Authentication Flow

```mermaid
flowchart TD
    Start([User visits app]) --> NoAuth{Has JWT cookie?}
    NoAuth -- No --> LoginPage[Login Page]
    NoAuth -- Yes --> Verify[Verify JWT signature]

    LoginPage --> Creds[Enter email + password]
    Creds --> POST["POST /api/auth/login"]
    POST --> Find[Find user by email]
    Find --> Check{Password valid?}
    Check -- No --> Error[Show error message]
    Check -- Yes --> SignJWT[Sign JWT with userId + role]
    SignJWT --> Cookie[Set httpOnly cookie]
    Cookie --> Redirect[Redirect to dashboard]

    Verify --> Expired{Token expired?}
    Expired -- Yes --> LoginPage
    Expired -- No --> RoleCheck{Check user role}

    RoleCheck -- customer --> CustDash[Customer Dashboard]
    RoleCheck -- agent --> AgentDash[Agent Dashboard]
    RoleCheck -- admin --> AdminDash[Admin Dashboard]

    subgraph "Session Management"
        Logout["POST /api/auth/logout"]
        Logout --> Clear[Clear cookie]
        Clear --> LoginPage
    end
```

---

## ✨ Features by Role

### 👤 Customer Dashboard

| Feature | Route | Description |
|---------|-------|-------------|
| **Overview** | `/dashboard` | Stats cards + premium payment trend chart |
| **My Policies** | `/dashboard/policies` | Searchable, filterable grid with policy cards |
| **Policy Detail** | `/dashboard/policies/[id]` | Full policy info, documents, claims history |
| **File Claim** | `ClaimsSection` | Multi-step wizard: policy → details → documents → review |
| **My Claims** | `/dashboard/claims` | Status tracking with visual badges |
| **Payments** | `/dashboard/payments` | Pay-now flow, confirmation modal, overdue alerts |
| **Documents** | `/dashboard/documents` | Drag-and-drop upload, file library |
| **Profile** | `/dashboard/profile` | Editable personal information |
| **Notifications** | `/dashboard/notifications` | Notification hub with read/unread states |
| **Search** | `/dashboard/search` | Search across own policies, claims, documents |

### 🧑‍💼 Agent Dashboard

| Feature | Route | Description |
|---------|-------|-------------|
| **Overview** | `/agent` | KPI cards + claims awaiting review table |
| **Customers** | `/agent/customers` | Register new customers, view all |
| **Create Policy** | `CustomersSection` | Create policies with plan presets |
| **Policies** | `/agent/policies` | Full policy table across all customers |
| **Claims Review** | `ClaimsReviewSection` | Approve/reject with remarks |
| **Search** | `/agent/search` | Cross-entity search |

### 👑 Admin Dashboard

| Feature | Route | Description |
|---------|-------|-------------|
| **Overview** | `/admin` | KPIs + monthly premium bar chart + policy-type pie chart |
| **Employees** | `/admin/employees` | Add/manage agents and admins |
| **Customers** | `/admin/customers` | Full customer management |
| **Policies** | `/admin/policies` | Cross-customer policy oversight |
| **Claims** | `/admin/claims` | Claims monitoring |
| **Reports** | `/admin/reports` | Approval rates, claims-by-status, exportable summaries |
| **Notifications** | `/admin/notifications` | System-wide notifications |
| **Search** | `/admin/search` | Global search across all entities |

### 🌐 Public Marketing Site

| Page | Route | Key Components |
|------|-------|----------------|
| **Landing** | `/` | Hero, Features Grid, How It Works, Stats, Plans, Testimonials, FAQ, CTA |
| **About** | `/about` | Company info, team, mission |
| **Contact** | `/contact` | Contact form with validation |
| **FAQ** | `/faq` | Frequently asked questions |
| **Policies** | `/policies` | Plans & pricing catalog |

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| **Authentication** | | | | |
| POST | `/api/auth/signup` | — | — | Register new user |
| POST | `/api/auth/login` | — | — | Login |
| POST | `/api/auth/logout` | ✓ | Any | Logout |
| GET | `/api/auth/me` | ✓ | Any | Get current user |
| POST | `/api/auth/change-password` | ✓ | Any | Change password |
| **Policies** | | | | |
| POST | `/api/policies/create` | ✓ | Agent/Admin | Create a policy |
| GET | `/api/policies/[id]` | ✓ | Any | Get policy details |
| **Claims** | | | | |
| GET | `/api/claims` | ✓ | Any | List claims |
| GET | `/api/claims/[id]` | ✓ | Any | Get claim details |
| **Payments** | | | | |
| GET | `/api/payments/[id]` | ✓ | Customer | Payment details |
| **Documents** | | | | |
| GET | `/api/documents` | ✓ | Any | List documents |
| POST | `/api/documents` | ✓ | Any | Upload document |
| GET | `/api/documents/[id]` | ✓ | Any | Get document |
| **Search** | | | | |
| GET | `/api/search` | ✓ | Any | Global search |
| GET | `/api/search/policies` | ✓ | Any | Search policies |
| GET | `/api/search/claims` | ✓ | Any | Search claims |
| GET | `/api/search/customers` | ✓ | Agent/Admin | Search customers |
| **Management** | | | | |
| GET | `/api/customers` | ✓ | Agent/Admin | List all customers |
| GET | `/api/employees` | ✓ | Admin | List all employees |
| GET | `/api/profile` | ✓ | Any | Get/update profile |
| **Reports** | | | | |
| GET | `/api/reports/export` | ✓ | Admin | Export report data |

---

## 🗄 Database Schema

```mermaid
erDiagram
    User ||--o{ Policy : "has"
    User ||--o{ Notification : "receives"
    Policy ||--o{ Claim : "has"
    Policy ||--o{ Payment : "generates"
    Claim ||--o{ Document : "attached"

    User {
        string id PK
        string email UK
        string password
        string name
        enum role "CUSTOMER | AGENT | ADMIN"
        datetime createdAt
    }

    Policy {
        string id PK
        string userId FK
        enum type "HEALTH | HOME | VEHICLE | TRAVEL | LIFE"
        enum status "ACTIVE | CANCELLED | EXPIRED | PENDING"
        float premium
        float coverageAmount
        date startDate
        date endDate
        datetime createdAt
    }

    Claim {
        string id PK
        string policyId FK
        string userId FK
        enum status "PENDING | APPROVED | REJECTED | UNDER_REVIEW"
        float amount
        string description
        string agentRemarks
        datetime createdAt
    }

    Payment {
        string id PK
        string policyId FK
        float amount
        enum status "PAID | PENDING | OVERDUE | FAILED"
        date dueDate
        datetime paidAt
    }

    Document {
        string id PK
        string claimId FK
        string filename
        string url
        enum type "POLICY | CLAIM | ID_PROOF | OTHER"
        datetime uploadedAt
    }

    Notification {
        string id PK
        string userId FK
        string title
        string message
        boolean read
        datetime createdAt
    }
```

---

## 🚀 Getting Started

```bash
# 1. Clone
git clone https://github.com/ROHITKUMAWAT001/insurance_ms.git
cd insurance_ms

# 2. Install
npm install

# 3. Generate Prisma client
npx prisma generate

# 4. Run migrations
npx prisma migrate deploy

# 5. Seed demo data
npx tsx prisma/seed.ts

# 6. Start development
npm run dev
```

App runs at **`http://localhost:3000`**.

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npx prisma studio` | GUI database browser |
| `npx prisma migrate dev` | Create migration after schema changes |
| `npx tsx prisma/seed.ts` | Seed demo data |

---

## 📁 Project Structure

```
insurance/
├── .env.example                  # Environment template
├── package.json                  # Dependencies & scripts
├── next.config.ts                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── postcss.config.mjs            # PostCSS configuration
│
├── prisma/
│   ├── schema.prisma             # Database schema (6 models)
│   └── seed.ts                   # Demo data seeder
│
├── public/
│   └── visuals/                  # Brand assets & illustrations
│       ├── 16x9/                 # Hero & banner images (10)
│       ├── 1x1/                  # Feature icons (10)
│       └── app-icons/            # App illustrations (9)
│
└── src/
    ├── app/
    │   ├── globals.css           # Global styles & Tailwind
    │   ├── layout.tsx            # Root layout
    │   ├── (marketing)/          # Public pages (5)
    │   ├── (auth)/               # Auth pages (3)
    │   ├── (dashboard)/          # Protected dashboards (22 pages)
    │   └── api/                  # REST API routes (17 routes)
    │
    ├── components/
    │   ├── ui/                   # Design system (10 components)
    │   └── dashboard/            # Dashboard components (10)
    │
    └── lib/                      # Shared utilities (5 files)
```

---

## 🎨 UI Component Library

| Component | Variants | Usage |
|-----------|----------|-------|
| **Button** | Primary, Secondary, Outline, Ghost, Danger | All actions across the app |
| **Card** | Default, Interactive, Bordered | Dashboards, policy grids, stats |
| **Badge** | Success, Warning, Error, Info, Neutral | Policy/claim/payment status |
| **Input** | Default, Error, Disabled, With Icon | All forms |
| **Modal** | Default, Large, Fullscreen | Claim submission, confirmations |
| **Toast** | Success, Error, Warning, Info | Notifications, feedback |
| **Loaders** | Spinner, Skeleton Card/Table/Line | Loading states |
| **Pagination** | Numbered, Prev/Next | Data tables, search results |
| **ConfirmDialog** | Default, Destructive | Delete, cancel, approve actions |
| **EmptyState** | With/Without Illustration | Empty lists, no results |

### Visual Assets

| Preview | Name | Preview | Name |
|---------|------|---------|------|
| <img src="public/visuals/16x9/hero-family-protection-16x9.png" width="100"/> | Hero Banner | <img src="public/visuals/16x9/onboarding-welcome-16x9.png" width="100"/> | Welcome |
| <img src="public/visuals/16x9/admin-analytics-scene-16x9.png" width="100"/> | Admin Analytics | <img src="public/visuals/16x9/agent-desk-review-16x9.png" width="100"/> | Agent Review |
| <img src="public/visuals/16x9/document-vault-scene-16x9.png" width="100"/> | Documents | <img src="public/visuals/16x9/claims-approved-banner-16x9.png" width="100"/> | Claims |
| <img src="public/visuals/16x9/cozy-home-protection-16x9.png" width="100"/> | Home | <img src="public/visuals/16x9/road-trip-vehicle-16x9.png" width="100"/> | Vehicle |
| <img src="public/visuals/16x9/health-checkup-scene-16x9.png" width="100"/> | Health | <img src="public/visuals/16x9/airport-travel-scene-16x9.png" width="100"/> | Travel |

---

## 📊 Development Timeline

```mermaid
gantt
    title Coverly Development Schedule (14 Days)
    dateFormat  YYYY-MM-DD
    axisFormat  %b %d

    section Scaffolding
    Project Setup & Configs      :done, 2026-07-20, 1d

    section Auth & Database
    Database Schema & Auth       :done, 2026-07-21, 1d

    section Customer Module
    Dashboard & Profile          :done, 2026-07-22, 1d

    section Policy Module
    Policy Management            :done, 2026-07-23, 1d

    section Payments
    Payment Tracking             :done, 2026-07-24, 1d

    section Claims Module
    Claims Management            :done, 2026-07-25, 1d

    section Documents
    Document Upload              :done, 2026-07-26, 1d

    section Reports
    Reports & Analytics          :done, 2026-07-27, 1d

    section Search
    Search & Filters             :done, 2026-07-28, 1d

    section Authorization
    RBAC & Permissions           :done, 2026-07-29, 1d

    section Polish
    Validation & Error Handling  :done, 2026-07-30, 1d
    Bug Fixes                    :done, 2026-07-31, 1d
    UI Improvements & Responsive :done, 2026-08-01, 1d
    Documentation & Deployment   :done, 2026-08-02, 1d
```

### Commit History

| Day | Date | Commits | Focus |
|-----|------|---------|-------|
| 1 | Jul 20 | 6 | Scaffold, Tailwind, UI components, utils, layout, marketing |
| 2 | Jul 21 | 5 | Prisma schema, JWT auth, rate limit, auth APIs, auth pages |
| 3 | Jul 22 | 4 | Dashboard layout, customer dashboard, topbar, profile |
| 4 | Jul 23 | 3 | Policy listing, API, cancel policy |
| 5 | Jul 24 | 1 | Payments listing |
| 6 | Jul 25 | 4 | Claims listing, submission, API, review |
| 7 | Jul 26 | 3 | Documents upload, API, drag-drop section |
| 8 | Jul 27 | 4 | Admin dashboard, reports, agent dashboard, visuals |
| 9 | Jul 28 | 4 | Pagination, search API, search pages, filters |
| 10 | Jul 29 | 5 | Sidebar, agent/admin pages, management APIs, change password |
| 11 | Jul 30 | 3 | Toast, error boundary, loading states |
| 13 | Aug 1 | 2 | Breadcrumbs, notifications page |
| 14 | Aug 2 | 1 | README, documentation |

---

## 📊 Feature Matrix

| Feature | Customer | Agent | Admin |
|---------|:--------:|:-----:|:-----:|
| View own policies | ✅ | ❌ | ❌ |
| View all policies | ❌ | ✅ | ✅ |
| File a claim | ✅ | ❌ | ❌ |
| Review/approve claims | ❌ | ✅ | ✅ |
| Make payments | ✅ | ❌ | ❌ |
| Upload documents | ✅ | ✅ | ✅ |
| Register customers | ❌ | ✅ | ✅ |
| Manage employees | ❌ | ❌ | ✅ |
| View reports | ❌ | ❌ | ✅ |
| Search own data | ✅ | ✅ | ✅ |
| Search all data | ❌ | ✅ | ✅ |
| Change password | ✅ | ✅ | ✅ |
| Notifications | ✅ | ✅ | ✅ |

---

## 🚀 Deployment (Vercel + Neon)

The project is fully **deployment-ready**. Live URL: deployed from the `main` branch of this repository.

**Stack:** Vercel (Next.js hosting) · Neon (managed PostgreSQL) · Vercel Blob (file storage)

### 1. Database (Neon)
1. Sign up at [neon.tech](https://neon.tech) and create a project.
2. Copy the **pooled** connection string:
   `postgresql://user:xxxx@ep-xxxx-pooler.region.aws.neon.tech/neondb?sslmode=require`

### 2. Push this repo to GitHub
```bash
git add -A
git commit -m "chore: prepare for production deployment"
git push origin main
```

### 3. Import on Vercel
1. Go to [vercel.com/new](https://vercel.com/new) → **Import** this GitHub repository.
2. Framework auto-detects as **Next.js**.
3. Add environment variables:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | your Neon pooled connection string |
| `JWT_SECRET` | `openssl rand -base64 32` |
| `BLOB_READ_WRITE_TOKEN` | Vercel Storage → Blob (optional but recommended) |

4. Click **Deploy**. The `vercel-build` script automatically runs
   `prisma generate → prisma migrate deploy → prisma db seed → next build`,
   so the schema and demo data are provisioned on first deploy.

### 4. Verify
Open your deployment URL and log in with the demo accounts above.
The seed is **idempotent** — re-deploys never wipe data.

---

## 📝 Notes

- **Payments are simulated** — no real payment gateway is connected
- **File uploads** use **Vercel Blob** in production and fall back to local `public/uploads` in dev
- **PostgreSQL** via Prisma migrations; `vercel-build` runs migrate + seed automatically
- Uses **Next.js 16 with App Router** conventions

---

<p align="center">
  <strong>Coverly Insurance Management Platform</strong><br/>
  Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Prisma
</p>
