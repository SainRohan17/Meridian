# Meridian — Client Analytics Dashboard

> _"Map your client analytics without the overhead. A focused workspace for the data you actually need."_

A premium, owner-scoped **client analytics dashboard** for small agencies, freelancers, and solo founders who need to track clients, recurring revenue, and lifetime value without the bloat of enterprise SaaS.

🌐 **Live Site:** [https://p3-beta-eight.vercel.app/](https://p3-beta-eight.vercel.app/)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Purpose & Goals](#-purpose--goals)
- [Key Features](#-key-features)
- [Application Map](#-application-map)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Design System](#-design-system)
- [Data Model (Supabase)](#-data-model-supabase)
- [Authentication & Demo Mode](#-authentication--demo-mode)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [How the Code is Wired](#-how-the-code-is-wired)
- [Deployment](#-deployment)
- [Security Model](#-security-model)
- [Accessibility](#-accessibility)
- [License](#-license)

---

## 🏠 Overview

**Meridian** is the third project in the [Freelance Portfolio](..) — a focused, opinionated admin portal that gives a single business owner a clean, fast, and secure place to:

- See **Monthly Recurring Revenue (MRR)**, **Lifetime Value (LTV)**, and **Growth Index** at a glance.
- Browse, search, sort, and paginate a **client roster** with status filters.
- **Create / edit / delete** clients via a validated modal form (Zod + React Hook Form).
- View a **6-month revenue line chart** rendered with Recharts.
- Sign in with **password** or **magic link (OTP)** — or load a one-click **Demo Mode** that uses bundled fake data (no Supabase project required).

It is intentionally **multi-tenant-by-owner**: every Supabase row carries an `owner_id` foreign key to `auth.users`, and Row Level Security (RLS) ensures users can only see their own data.

---

## 🎯 Purpose & Goals

| Goal | How the App Achieves It |
| --- | --- |
| **Zero-friction evaluation** | "Load Demo Account" button + a one-click cookie that swaps the live data source for bundled fake clients + revenue events. |
| **Just the data you actually need** | One Overview page with 4 KPIs, a 6-month revenue chart, and the 5 most recent clients / transactions — no clutter. |
| **Owner-scoped data safety** | Every read & write is guarded by Postgres RLS policies bound to `auth.uid()`. |
| **Frictionless CRUD** | Inline modal with Zod-validated forms; optimistic invalidation of the `clients` query after every mutation. |
| **Premium feel on commodity hosting** | Tailwind v4 glassmorphism, animated glow layers, IntersectionObserver-driven reveal animations, all rendered on Vercel's edge. |

---

## ✨ Key Features

-  **Auth** — Password & Magic Link (OTP) via Supabase Auth, plus a "Load Demo Account" shortcut.
-  **Overview Dashboard** — MRR, Active Clients, Total Transaction Volume, Growth Index, 6-month line chart, recent activity, recent clients ([`overview/page.tsx`](project-3-client-dashboard/src/app/(dashboard)/overview/page.tsx:19)).
-  **Client Registry** — paginated, searchable, sortable client roster with status filters ([`clients/page.tsx`](project-3-client-dashboard/src/app/(dashboard)/clients/page.tsx:31)).
-  **Client CRUD** — create / edit / delete with a Zod-validated modal form, Radix Dialog, and TanStack Query mutations ([`clients/page.tsx`](project-3-client-dashboard/src/app/(dashboard)/clients/page.tsx:31)).
-  **Analytics Page** — debounce-free search, status filter, column sort, and pagination ([`analytics/page.tsx`](project-3-client-dashboard/src/app/(dashboard)/analytics/page.tsx:24)).
-  **Settings** — profile editing (full name, avatar URL, role), destructive logout, account info ([`settings/page.tsx`](project-3-client-dashboard/src/app/(dashboard)/settings/page.tsx:17)).
-  **Collapsible Sidebar** — Zustand-persisted UI state for the desktop nav rail ([`ui.store.ts`](project-3-client-dashboard/src/store/ui.store.ts:10)).
-  **Middleware Auth Gate** — server-side route protection with a "demo bypass" cookie ([`middleware.ts`](project-3-client-dashboard/src/middleware.ts:1), [`supabase/middleware.ts`](project-3-client-dashboard/src/lib/supabase/middleware.ts:4)).
-  **Landing Page** — marketing one-pager with hero, feature grid, and interactive product preview tabs ([`page.tsx`](project-3-client-dashboard/src/app/page.tsx:21)).
-  **Recharts Integration** — dynamic-imported line chart for the revenue timeline ([`RevenueLineChart.tsx`](project-3-client-dashboard/src/components/overview/RevenueLineChart.tsx:1)).
-  **Reveal-on-scroll animations** — IntersectionObserver pattern in the landing page and dashboard layout.

---

## 🗺 Application Map

The app uses Next.js App Router **route groups** to keep marketing, auth, and dashboard concerns isolated:

| Route | Type | Component | Purpose |
| --- | --- | --- | --- |
| `/` | Public landing | [`LandingPage`](project-3-client-dashboard/src/app/page.tsx:21) | Marketing one-pager with "Load Demo Account" shortcut. |
| `/login` | Auth | [`LoginPage`](project-3-client-dashboard/src/app/(auth)/login/page.tsx:10) | Password / Magic Link tabs + Demo button. |
| `/overview` | Dashboard | [`OverviewPage`](project-3-client-dashboard/src/app/(dashboard)/overview/page.tsx:19) | KPIs, revenue chart, recent activity. |
| `/clients` | Dashboard | [`ClientsPage`](project-3-client-dashboard/src/app/(dashboard)/clients/page.tsx:31) | Full client CRUD with modal form. |
| `/analytics` | Dashboard | [`AnalyticsPage`](project-3-client-dashboard/src/app/(dashboard)/analytics/page.tsx:24) | Searchable, sortable, paginated roster. |
| `/settings` | Dashboard | [`SettingsPage`](project-3-client-dashboard/src/app/(dashboard)/settings/page.tsx:17) | Profile editing, sign-out, danger zone. |
| `/api/auth/callback` | API | [`callback/route.ts`](project-3-client-dashboard/src/app/api/auth/callback/route.ts:4) | OAuth / magic-link code exchange. |

**Route group layouts**

- [`(auth)/layout.tsx`](project-3-client-dashboard/src/app/(auth)/layout.tsx:1) — split-pane, decorative background for sign-in.
- [`(dashboard)/layout.tsx`](project-3-client-dashboard/src/app/(dashboard)/layout.tsx:35) — collapsible sidebar + top header + content area.
- [`middleware.ts`](project-3-client-dashboard/src/middleware.ts:1) — protects `/overview`, `/analytics`, `/clients`, `/settings` (unless demo cookie is set) and redirects logged-in users away from `/login`.

---

## 🛠 Tech Stack

| Layer | Technology | Notes |
| --- | --- | --- |
| **Framework** | [Next.js 15.3](https://nextjs.org) (App Router) | Server + client components, route groups, server actions. |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) | Strict mode. |
| **UI** | [React 19](https://react.dev) | Server Components, `useFormState`, `useFormStatus`. |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) | `@tailwindcss/postcss`, glassmorphism utility classes defined in [`globals.css`](project-3-client-dashboard/src/app/globals.css:1). |
| **State — server cache** | [TanStack Query v5](https://tanstack.com/query) | `staleTime: 60_000`, no refetch on window focus. |
| **State — client UI** | [Zustand](https://zustand-demo.pmnd.rs) | Persisted sidebar collapse state. |
| **Forms & Validation** | [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) + [`@hookform/resolvers`](https://github.com/react-hook-form/resolvers) | Type-safe form schemas. |
| **Auth & DB** | [Supabase](https://supabase.com) (`@supabase/supabase-js`, `@supabase/ssr`) | Postgres + Auth + RLS. |
| **Charts** | [Recharts 2.15](https://recharts.org) | Dynamic-imported (no SSR) for the revenue line chart. |
| **UI Primitives** | [Radix UI](https://www.radix-ui.com) | Dialog, Dropdown Menu, Select, Label, Slot. |
| **Icons** | [lucide-react](https://lucide.dev) | Tree-shakeable SVG icons. |
| **Utilities** | `clsx`, `tailwind-merge`, `class-variance-authority` | `cn()` helper in [`utils.ts`](project-3-client-dashboard/src/lib/utils.ts:1). |
| **Linting** | ESLint (Next.js config) | Default `next lint`. |
| **Deployment** | [Vercel](https://vercel.com) | Edge CDN, zero-config Next.js hosting. |

---

## 📂 Project Structure

```
project-3-client-dashboard/
├── public/
│   └── favicon.svg
├── supabase/
│   ├── migrations/
│   │   └── 0001_init.sql          # Schema, RLS policies, new-user trigger
│   └── seed.sql                   # Demo user + synthetic revenue events
├── src/
│   ├── middleware.ts              # Auth gate + demo-cookie bypass
│   ├── app/
│   │   ├── globals.css            # Tailwind v4 + custom utilities
│   │   ├── layout.tsx             # Root layout: metadata, Providers, ambient glows
│   │   ├── providers.tsx          # TanStack Query client
│   │   ├── page.tsx               # Landing / marketing page
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   └── login/page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx         # Sidebar + header + content
│   │   │   ├── overview/page.tsx
│   │   │   ├── clients/page.tsx
│   │   │   ├── analytics/page.tsx
│   │   │   └── settings/page.tsx
│   │   └── api/
│   │       └── auth/callback/route.ts
│   ├── components/
│   │   ├── brand/Logo.tsx
│   │   └── overview/RevenueLineChart.tsx
│   ├── hooks/
│   │   ├── useAuth.ts             # Reads & clears the Supabase session
│   │   ├── useClients.ts          # Fetches the clients list (with demo fallback)
│   │   └── useRevenue.ts          # Fetches revenue events (with demo fallback)
│   ├── lib/
│   │   ├── demo-data.ts           # Bundled fake clients + 180 days of revenue
│   │   ├── utils.ts               # cn(), formatCurrency(), formatDate()
│   │   └── supabase/
│   │       ├── client.ts          # Browser-side Supabase client
│   │       ├── server.ts          # RSC / route handler client
│   │       └── middleware.ts      # Session-refresh + route protection
│   └── store/
│       └── ui.store.ts            # Persisted sidebar collapse state
├── package.json
├── postcss.config.mjs
├── next.config.ts
├── tsconfig.json
└── README.md
```

---

## 🎨 Design System

A restrained, mostly-monochrome palette with **deep navy (`#0A1929`)** as the brand color, accented by **blue (`#2563EB`)** and **cyan (`#06B6D4`)**. The body background is a cool off-white (`#F4F6FA`) layered with SVG-based ambient glows (`sn-bg`, `sn-glow-blue`, `sn-glow-purple`, `sn-glow-cream`) that are defined in [`globals.css`](project-3-client-dashboard/src/app/globals.css:1).

**Visual motifs**

- **Glassmorphism** — `backdrop-blur-2xl` + semi-transparent surfaces on the sidebar, header, and login card.
- **Ambient glows** — fixed, full-viewport radial gradients that move subtly behind content.
- **Reveal-on-scroll** — every section uses an `IntersectionObserver` to add a `revealed` class, paired with CSS keyframes.
- **Pill nav, card-first layout, monospace step badges** — consistent across the landing page, login, and dashboard.

**Custom utility classes** (defined in `globals.css`)

| Class | Purpose |
| --- | --- |
| `sn-bg`, `sn-noise`, `sn-glow-*` | Ambient background layers. |
| `reveal-on-scroll` / `.revealed` | IntersectionObserver animation hooks. |
| `nav-active` | Active state for dashboard sidebar items. |
| `badge`, `badge-active`, `badge-inactive`, `badge-lead` | Status pills on the clients table. |

---

## 🗃 Data Model (Supabase)

All tables live in the `p3_dashboard` schema to keep them isolated from any other projects sharing the Supabase instance. See [`0001_init.sql`](project-3-client-dashboard/supabase/migrations/0001_init.sql:1).

### `p3_dashboard.profiles`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK → `auth.users.id` | One row per Supabase user. |
| `full_name` | `text` | |
| `avatar_url` | `text` | |
| `role` | `text` | `owner` / `admin` / `member`. |
| `updated_at` | `timestamptz` | |

### `p3_dashboard.clients`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | `gen_random_uuid()`. |
| `owner_id` | `uuid` FK → `auth.users.id` | Drives RLS. |
| `name` | `text` | Required. |
| `email`, `phone` | `text` | Optional. |
| `status` | `text` | `active` / `inactive` / `lead`. |
| `monthly_revenue` | `numeric(12,2)` | Used for MRR rollups. |
| `created_at` | `timestamptz` | Default `now()`. |

### `p3_dashboard.revenue_events`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` PK | |
| `owner_id` | `uuid` FK → `auth.users.id` | |
| `occurred_on` | `date` | Drives the line chart. |
| `amount` | `numeric(12,2)` | |
| `source` | `text` | e.g. `Stripe Checkout`, `Wire Transfer`. |

**Indexes** — `(owner_id)` on `clients`; `(owner_id, occurred_on DESC)` on `revenue_events`.

**Trigger** — `on_auth_user_created` calls `p3_dashboard.handle_new_user()` to auto-insert a profile row whenever a new auth user signs up.

### Seed Data

[`supabase/seed.sql`](project-3-client-dashboard/supabase/seed.sql:1) provisions:

- A test user: `demo@meridian.app` / `password123` (created via `auth.users` + `auth.identities` insert).
- A matching `profiles` row.
- A batch of synthetic `revenue_events` covering the last 180 days for that user.

---

## 🔐 Authentication & Demo Mode

Meridian supports **three** sign-in paths:

1. **Email + password** — `supabase.auth.signInWithPassword()`.
2. **Magic Link (OTP)** — `supabase.auth.signInWithOtp()`; callback is handled by [`/api/auth/callback`](project-3-client-dashboard/src/app/api/auth/callback/route.ts:4).
3. **Demo Mode** — `enableDemoMode()` writes a `meridian_demo_mode=true` cookie that is checked by the auth middleware. The data hooks ([`useClients`](project-3-client-dashboard/src/hooks/useClients.ts:16), [`useRevenue`](project-3-client-dashboard/src/hooks/useRevenue.ts:12)) return bundled data from [`demo-data.ts`](project-3-client-dashboard/src/lib/demo-data.ts:34) when this cookie is present.

The middleware ([`supabase/middleware.ts`](project-3-client-dashboard/src/lib/supabase/middleware.ts:4)) is the single source of truth for route protection:

- Unauthenticated visitors hitting `/overview | /analytics | /clients | /settings` (and not in demo mode) → redirected to `/login`.
- Authenticated or demo visitors hitting `/login` or `/` → redirected to `/overview`.
- The Supabase session cookie is refreshed on every request via `updateSession()`.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18.18+** (Node 20 LTS recommended)
- **npm 9+** (or yarn / pnpm / bun)
- A **Supabase** project (free tier is fine) — _or_ use Demo Mode without one.

### 1. Install

```bash
cd project-3-client-dashboard
npm install
```

### 2. Configure the Database

1. Open the Supabase SQL Editor for your project.
2. Paste the contents of [`supabase/migrations/0001_init.sql`](project-3-client-dashboard/supabase/migrations/0001_init.sql:1) and run it.
3. (Optional) Paste [`supabase/seed.sql`](project-3-client-dashboard/supabase/seed.sql:1) and run it to provision the demo user + synthetic events.

### 3. Configure Environment

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> If you only want to explore the UI, you can skip this step — the app falls back to placeholder values and the **"Load Demo Account"** button will use the bundled fake data.

### 4. Run the Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Sign In

You have three options on the login screen:

- **Password** — use the seeded `demo@meridian.app` / `password123`.
- **Magic Link** — enter any email; the link is sent via Supabase.
- **Load Demo Account** — one click, no Supabase required.

---

## ⚙️ Environment Variables

| Variable | Required? | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Recommended | Your Supabase project URL. Falls back to a placeholder so the app still builds. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Recommended | Supabase anon (public) key. Falls back to a placeholder. |
| `NODE_ENV` | Auto | Set by Next.js (`development` / `production`). |

Both `NEXT_PUBLIC_*` variables are exposed to the browser by design — they are safe to ship and are gated by RLS on the server side.

---

## 📜 Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `next dev` | Start the local dev server with HMR on port 3000. |
| `build` | `next build` | Produce a production-optimized build in `.next/`. |
| `start` | `next start` | Serve the production build (requires `build` first). |
| `lint` | `next lint` | Run ESLint with the Next.js config. |

---

## 🔌 How the Code is Wired

```
┌────────────────────────┐         ┌─────────────────────────┐
│  (dashboard) layout    │◀────────┤      middleware.ts      │
│  sidebar + header      │         │  session refresh        │
└──────────┬─────────────┘         │  auth gate (with demo)  │
           │                       └─────────────────────────┘
           ▼
┌────────────────────────────────────────────────────────────────┐
│  /overview     /clients      /analytics      /settings        │
│  useRevenue()  useClients()  useClients()   profile fetch     │
│       │             │            │               │            │
│       └─────┬───────┴─────┬──────┘               │            │
│             ▼             ▼                      ▼            │
│      TanStack Query  (5-min stale, no refetch-on-focus)       │
│             │                                                │
│             ▼                                                │
│  isDemoMode() ?  →  return DEMO_* (in-memory)                 │
│                 ↘  return supabase.from("clients") / ...      │
└────────────────────────────────────────────────────────────────┘
```

**Key files to read in order:**

1. [`src/middleware.ts`](project-3-client-dashboard/src/middleware.ts:1) — the auth + demo gate.
2. [`src/lib/supabase/middleware.ts`](project-3-client-dashboard/src/lib/supabase/middleware.ts:4) — session refresh + redirect rules.
3. [`src/hooks/useClients.ts`](project-3-client-dashboard/src/hooks/useClients.ts:16) and [`useRevenue.ts`](project-3-client-dashboard/src/hooks/useRevenue.ts:12) — the data layer with demo fallback.
4. [`src/app/(dashboard)/layout.tsx`](project-3-client-dashboard/src/app/(dashboard)/layout.tsx:35) — sidebar, header, and the IntersectionObserver-based reveal pattern.
5. [`src/app/(dashboard)/clients/page.tsx`](project-3-client-dashboard/src/app/(dashboard)/clients/page.tsx:31) — full CRUD example using `useMutation` + `useQueryClient.invalidateQueries`.

---

## ☁️ Deployment

The project is configured for **Vercel** and is currently live at [https://p3-beta-eight.vercel.app/](https://p3-beta-eight.vercel.app/).

### One-Click Deploy

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add the two `NEXT_PUBLIC_SUPABASE_*` environment variables in **Project Settings → Environment Variables**.
4. Deploy. Subsequent pushes to `main` auto-deploy.

### Manual / Other Hosts

- **Build output:** `.next/`
- **Build command:** `next build`
- **Start command:** `next start`
- **Node version:** 20 LTS or later

### Database Migrations

When you change [`supabase/migrations/0001_init.sql`](project-3-client-dashboard/supabase/migrations/0001_init.sql:1), re-run it in the Supabase SQL Editor (or wire up the Supabase CLI for versioned migrations).

---

## 🛡 Security Model

- **Row Level Security** is enabled on every table in `p3_dashboard` (see [`0001_init.sql`](project-3-client-dashboard/supabase/migrations/0001_init.sql:33)).
- **Owner-scoped policies** ensure a user can only read or modify their own `clients` and `revenue_events`.
- **Anon key only** — the server never uses the service role key. All access is mediated by RLS.
- **No secrets in the bundle** — only `NEXT_PUBLIC_*` env vars are shipped to the client.
- **Cookie-based demo bypass** is intentionally simple and expires after 24h; it does not bypass RLS for any non-demo writes because the demo data path returns in-memory objects.

---

## ♿ Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<aside>`, `<nav>`, `<footer>`).
- Radix UI primitives for **Dialog** (create/edit client modal) and **Dropdown Menu** ship with full keyboard and screen-reader support.
- Form fields are paired with `<label>`s and `htmlFor`; validation errors use `aria-live` regions via React Hook Form.
- Color contrast — deep navy on light surfaces and white on dark surfaces both pass WCAG AA.
- The sidebar collapse / mobile drawer respects `aria-expanded` and `aria-controls`.

---

## 📄 License

This project is provided as a **portfolio / starter template**. The fictional brand "Meridian", the demo profile (`Alex Carter`), the bundled fake client names (Acme, Stark Industries, Wayne Enterprises, etc.), and all phone numbers / emails are placeholders. Reuse the architecture freely.

---

_Built with Next.js 15, React 19, Supabase, TanStack Query, Zustand, Recharts, and Tailwind CSS v4._