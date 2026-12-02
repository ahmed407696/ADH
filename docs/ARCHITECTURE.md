# ADI HASH — Architecture Document (Phase 3)

## 1. Technology stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + React 19 + TypeScript** | Component-based, SSR/static, mature ecosystem |
| Styling | **Tailwind CSS** with centralized design tokens | Consistent design system, responsive, maintainable |
| Frontend hosting | **Static export → Cloudflare Pages** | Unlimited static bandwidth, free SSL, custom domain, free CI/CD from GitHub. Can be swapped for Netlify/GitHub Pages — frontend is fully portable |
| Backend | **Supabase free tier** | PostgreSQL 500 MB, Auth (Argon2id), Storage 1 GB, Edge Functions 500k/mo — all free |
| Server logic | **Supabase Edge Functions (TypeScript)** | Secure server-side validation, rate limiting, email, file handling. Runs in the Supabase cloud, not on the host |
| Validation | **Zod** (client + server) | Single schema definitions, XSS-safe output |
| Email | **Resend** (free tier, optional) | Quote notifications. If not configured, inquiries are still stored and visible in admin |
| Fonts | **Sora + Inter** self-hosted via `next/font` | No external requests, no layout shift, offline-capable |

## 2. Deployment topology

```
Visitor's browser
  │
  ├──► Cloudflare Pages (static HTML/CSS/JS + images)   ← unlimited bandwidth, free SSL
  │
  └──► https://<project>.supabase.co/functions/...      ← Supabase Edge Functions
         ├── PostgreSQL  → quotes, audit_log tables
         ├── Storage     → private quote-attachments bucket
         ├── Auth        → admin login (Argon2id, RLS)
         └── Resend API  → email notifications
```

- **No server code runs on the hosting provider.** The site is fully static and can be deployed to *any* static host.
- **All dynamic behavior lives in Supabase**, which is the single source of truth for customer inquiries.
- **Secrets stay server-side**: `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` are only referenced inside Edge Functions. They are never in the frontend bundle.

## 3. Database structure (Supabase Postgres)

```sql
-- Quote / inquiry requests
create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,           -- human-readable, e.g. ADH-7F3K9Q2X
  product_id text,
  product_model text,
  required_power_kva numeric(8,2),
  required_power_kw  numeric(8,2),
  voltage text, frequency text, phase text, fuel_type text,
  quantity integer,
  application text, installation_location text,
  technical_requirements text,
  attachments jsonb default '[]'::jsonb,   -- [{name, key, size, contentType}]
  full_name text not null, company text, email text not null, phone text not null,
  country text, message text,
  status text not null default 'new',       -- new | in_review | quoted | won | lost | archived
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Audit trail for admin actions (status changes, logins)
create table public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor text, action text not null, entity text, entity_id text,
  details jsonb, created_at timestamptz not null default now()
);

-- Optional (PRODUCTS_SOURCE=db): full product catalogue in DB,
-- editable from the admin dashboard. See supabase/migrations/.
```

Row Level Security: `quotes` is readable/writable only by authenticated admins; anonymous visitors never touch the table directly — they go through Edge Functions which use the service-role key and enforce their own rules.

## 4. Project folder structure

```
adi-hash/
├── supabase/
│   ├── config.toml                 # Supabase CLI project config
│   ├── migrations/0001_init.sql    # schema + RLS + storage bucket
│   └── functions/                  # Edge Functions (backend)
│       ├── quotes/new/             # POST create inquiry
│       ├── quotes/list/            # GET  (admin)
│       ├── quotes/status/          # PATCH (admin)
│       ├── quotes/lookup/          # GET  public reference lookup
│       ├── contact/new/            # POST contact form
│       ├── uploads/sign/           # POST signed upload URL
│       └── products/list|upsert|delete (DB-mode catalogue)
├── public/
│   ├── logo.svg, favicon.svg, _headers, _redirects
│   └── images/                     # generated photography
├── shared/schema.ts                # zod schemas (client + server)
├── src/
│   ├── app/                       # pages (App Router)
│   ├── components/                # UI + layout + sections
│   ├── data/                      # CENTRALIZED CONTENT (edit here!)
│   │   ├── site.ts   products.ts  applications.ts  resources.ts
│   ├── lib/                       # config, supabase client, api wrappers
│   └── types/
├── tests/                         # vitest unit tests
├── tools/mock-api.mjs             # local API mock for e2e testing
└── docs/                          # deployment, security, admin, maintenance
```

## 5. Security model (summary — see docs/SECURITY.md)

- **Input**: Zod validation on client (UX) and server (authority). Output encoded by React.
- **Injection**: PostgREST parameterized queries only; no string-concatenated SQL anywhere.
- **Spam/abuse**: honeypot field, server-side rate limiting (per IP, sliding window), strict schema limits, optional Cloudflare Turnstile.
- **Auth**: Supabase Auth (Argon2id), least-privilege RLS, admin routes client-guarded + API-enforced.
- **Uploads**: type + magic-byte validation, size cap 10 MB, UUID filenames, private storage bucket, signed uploads, never public.
- **Headers**: CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy (Cloudflare `_headers` + Edge Function CORS).
- **Secrets**: `.env` / Supabase secrets only; `.env.example` documents variables; `.env*` gitignored.

## 6. Admin architecture

- **Login**: `/admin/login` — Supabase email/password. First admin user created via documented SQL/CLI step (no default credentials).
- **Dashboard**: `/admin` — list/filter/search inquiries, change status, view details, export CSV.
- **Products**: file-mode (`PRODUCTS_SOURCE=file`): edit `src/data/products.ts`. DB-mode (`PRODUCTS_SOURCE=db`): full CRUD in dashboard via Edge Functions.
- **Audit**: every status change is written to `audit_log`.

## 7. Content management (non-programmer friendly)

- **Change a product** → edit one file: `src/data/products.ts` (add/delete/edit fields, images, categories, featured flag).
- **Change homepage text, contact info, phone, WhatsApp, email, social links, FAQ, SEO metadata** → edit `src/data/site.ts` (single file, comments included).
- **Applications & resources** → `src/data/applications.ts`, `src/data/resources.ts`.
