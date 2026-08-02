# Coverly — Insurance Management Platform

A full-stack, multipage insurance management platform built with **Next.js 16, TypeScript, Tailwind CSS, Prisma (SQLite), and JWT auth** — styled after SafetyWing's warm, editorial design language (cream backgrounds, coral accents, serif display type).

## ✨ What's included

**Public marketing site**
- Landing page — hero, features, how-it-works, animated stats, plans preview, testimonials carousel, FAQ accordion, CTA banner
- About, Contact (with form), FAQ (standalone), Policies/Plans catalog
- Login & Signup — split-screen auth pages with role selector, demo-account quick-fill

**Customer dashboard**
- Overview with stat cards + premium payment chart
- My Policies (search/filter, grid view) + policy detail page
- Claims — multi-step submission modal (policy → details → documents → review) + status tracking
- Payments — pay-now flow with confirmation modal, overdue alerts
- Documents — drag-and-drop upload
- Profile — editable personal info

**Agent dashboard**
- Overview with KPIs + claims-awaiting-review table
- Customers — register new customers, create policies (with plan presets)
- Policies — full policy table across all customers
- Claims Review — approve/reject with remarks

**Admin dashboard**
- Business overview — KPIs + monthly premium bar chart + policy-type pie chart
- Employees — add agents/admins
- Customers, Policies, Claims (shared with agent views)
- Reports — approval rate, claims-by-status breakdown, exportable summary

**Shared UI system**: buttons, badges/status pills, cards, modals, toasts, skeleton/spinner loaders, empty states, accordions, carousels — all built to a consistent cream/navy/coral design system.

## 🔑 Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@coverly.demo | password123 |
| Agent | agent@coverly.demo | password123 |
| Customer | customer@coverly.demo | password123 |

(Also usable via the "Try a demo account" quick-fill buttons on the login page.)

## 🛠 Tech stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Backend**: Next.js API routes, Prisma ORM
- **Database**: SQLite (file-based, zero setup — swap to PostgreSQL by changing `datasource` in `prisma/schema.prisma` and `DATABASE_URL`)
- **Auth**: JWT (httpOnly cookie) + bcrypt password hashing
- **Charts**: Recharts
- **Icons**: Lucide

## 🚀 Running it

```bash
npm install
npx prisma generate
npx prisma migrate deploy   # or `npx prisma migrate dev` first time
npx tsx prisma/seed.ts      # seeds demo users, policies, claims, payments

# Development
npm run dev

# Production (recommended in low-memory environments — much lighter than dev/Turbopack)
npm run build
npm run start
```

The app runs on `http://localhost:3000` by default.

## 📁 Structure

```
src/
  app/
    (marketing)/     — public pages (landing, about, contact, faq, policies)
    (auth)/          — login, signup
    (dashboard)/     — role-based dashboards (dashboard/, agent/, admin/)
    api/             — REST endpoints (auth, claims, payments, policies, documents, etc.)
  components/
    ui/              — Button, Card, Badge, Modal, Toast, Loaders, Input, etc.
    layout/          — Navbar, Footer
    marketing/       — Hero, Features, FAQ, Testimonials, etc.
    dashboard/       — Sidebar, Topbar, charts, section components
  lib/               — prisma client, auth helpers, constants, utils
prisma/
  schema.prisma      — Users, Policies, Claims, Payments, Documents, Notifications
  seed.ts            — demo data generator
```

## 🔒 Role-based access

Route protection is handled in `src/proxy.ts` (Next.js middleware): unauthenticated users are redirected to `/login`; customers can't access `/agent` or `/admin`; agents can't access `/admin`.

## 📌 Notes

- This is a demo/internship-style project — payments are simulated (no real payment gateway), and file uploads are stored locally under `public/uploads`.
- To move to PostgreSQL for production, update `prisma/schema.prisma`'s datasource provider and `DATABASE_URL` in `.env`, then re-run migrations.
