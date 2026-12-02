# ADI HASH — Website & Quote System

A premium, futuristic, secure website for the **ADI HASH** generator brand, built as a
static Next.js site with a Supabase backend for quotation requests, admin dashboard,
and email notifications. Deployable **free of recurring hosting costs**.

---

## 1. What's included

| Feature | Status |
|---|---|
| Homepage with hero, categories, featured products, advantages, industries, quote form | ✅ |
| About page (mission, vision, values, quality commitment) | ✅ |
| Products catalogue — search, category filters, power-range filter, sorting, comparison | ✅ |
| Product pages — full datasheet-style specifications, gallery | ✅ |
| Request a Quote — multi-step form, validation, file uploads, unique reference, confirmation page | ✅ |
| Reference tracking (enter your reference to check status) | ✅ |
| Applications — 8 landing pages (SEO topic clusters) | ✅ |
| Contact page — validated form, WhatsApp, email, phone, map placeholder | ✅ |
| Resources — selection guides, maintenance guides, technical articles, FAQs | ✅ |
| Admin dashboard — login, inquiry list, search/filter, status workflow, CSV export, audit log | ✅ |
| Security — input validation, rate limiting, honeypot, RLS, secure uploads, CSP headers | ✅ |
| SEO — metadata, OG tags, sitemap, robots, semantic HTML, structured data-ready | ✅ |
| Free hosting architecture — Cloudflare Pages (frontend) + Supabase free tier (backend) | ✅ |

## 2. Quick start (local development)

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
#   Fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
#   from your Supabase project (https://app.supabase.com)

# 3. Run locally
npm run dev            # http://localhost:3000

# 4. (Optional) Run the local API mock to test the quote flow without Supabase
npm run mock:api       # http://localhost:8787
#   Then set in .env.local:  NEXT_PUBLIC_API_BASE=http://localhost:8787
#   and rebuild: npm run build
```

## 3. Folder structure

```
adi-hash/
├── supabase/                  # Backend (deployed to Supabase)
│   ├── config.toml            #   Supabase CLI project config
│   ├── migrations/0001_init.sql  # Database schema, RLS, storage
│   └── functions/             #   Edge Functions (secure API)
├── public/
│   ├── logo.svg, favicon.svg  # Brand assets
│   ├── _headers, _redirects   # Cloudflare security headers
│   └── images/                # Site photography
├── shared/schema.ts           # Shared validation schemas (client + server)
├── src/
│   ├── app/                   # Pages (App Router)
│   ├── components/            # UI, layout, sections, forms
│   ├── data/                  # ⭐ CENTRALIZED CONTENT — edit here
│   │   ├── site.ts            #    Homepage, contact, FAQ, SEO
│   │   ├── products.ts        #    Product catalogue
│   │   ├── applications.ts    #    Applications
│   │   └── resources.ts       #    Articles
│   └── lib/                   # Config, API client, utilities
├── tests/                     # Vitest unit tests
├── tools/                     # Local API mock + static preview server
└── docs/                      # Deployment, security, admin, maintenance docs
```

## 4. Key documentation

| Document | What it covers |
|---|---|
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Deploy to Cloudflare Pages + Supabase, HTTPS, custom domain |
| [docs/HOSTING_COMPARISON.md](docs/HOSTING_COMPARISON.md) | Free hosting research and the chosen architecture |
| [docs/SECURITY.md](docs/SECURITY.md) | Security model, controls, and review checklist |
| [docs/ADMIN.md](docs/ADMIN.md) | Admin dashboard setup, daily use, creating admin users |
| [docs/MAINTENANCE.md](docs/MAINTENANCE.md) | How to update products, content, images, and SEO |
| [docs/BACKUP.md](docs/BACKUP.md) | Backup and recovery procedures |
| [docs/TESTING.md](docs/TESTING.md) | How to run tests and what was verified |
| [docs/COMPETITOR_RESEARCH.md](docs/COMPETITOR_RESEARCH.md) | Competitor analysis (Cummins, Generac, FG Wilson, …) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Technical architecture decisions |

## 5. ⚠️ Before launch — replace placeholders

1. **Products** — `src/data/products.ts` contains clearly-marked **demonstration data**.
   Replace names, model numbers, and specifications with real ADI HASH products.
2. **Contact details** — email, phone, WhatsApp, and address in `src/data/site.ts`.
3. **Images** — AI-generated hero/product/application images and SVG placeholders must be
   replaced with real product photography (see `docs/MAINTENANCE.md`).
4. **Legal** — privacy policy is a placeholder; have it reviewed legally.
5. **Admin account** — create the first admin user (see `docs/ADMIN.md`). No default
   credentials exist anywhere in the code.
6. **Email** — configure a Resend API key for quote notifications (optional but recommended).

## 6. Important honest limitations

- **Free hosting is not unlimited or permanent.** Providers can change free tiers.
  Supabase free projects pause after 7 days of inactivity (they wake automatically on the
  next request). See `docs/HOSTING_COMPARISON.md` for all limits and costs.
- **A domain name is not free** — registering a domain is a separate annual cost.
- **No automated database backups on the Supabase free tier** — follow `docs/BACKUP.md`.
