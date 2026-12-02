# ADI HASH — Free Hosting Comparison (Phase 1, verified 2026-11-28)

## 1. Requirement

Host the ADI HASH website **free of recurring hosting cost**, with HTTPS, custom domain, Git-based deployment, a secure backend for quotation submissions, and a path to scale later.

## 2. Comparison table

| Provider | Hosting | Database | SSL / HTTPS | Free-tier limits | Main limitations |
|---|---|---|---|---|---|
| **Vercel** | Static + serverless functions (Next.js) | None built-in (use Supabase/Neon) | Free automatic HTTPS | 100 GB bandwidth/mo, ~1 M function invocations/mo, 4 CPU-h/mo, 360 GB-h memory, 5,000 image transforms/mo, 1 deploying seat | Hobby plan is **personal/non-commercial use only** per Vercel ToS — commercial use technically requires Pro ($20/mo). Function timeout 10 s. Pauses on limit exceed. |
| **Netlify** | Static + serverless functions | None built-in | Free automatic HTTPS | New accounts: 300 credits/mo (bandwidth 20 credits/GB, requests 2 credits/10k, compute 10 credits/GB-h). Legacy accounts: 100 GB bandwidth, 125k function invocations | Credit pool can drain fast; site pauses when exhausted. Commercial use allowed. Form submissions limited on free. |
| **Cloudflare Pages** | Static + Pages Functions | None built-in (use D1/KV/DO or external) | Free automatic HTTPS | **Unlimited static bandwidth/requests**, 500 builds/mo, 20,000 files, 25 MiB/file, 100k Functions requests/day (10 ms CPU) | Functions CPU cap is very low (10 ms) — heavy server logic won't fit; 25 MiB file limit; large-file hosting against ToS. |
| **GitHub Pages** | Static only | None | Free HTTPS via Let's Encrypt | 1 GB site size, soft 100 GB/mo bandwidth, 10 builds/hour | **No server-side functions** — cannot run the quote API or admin dashboard. Not suitable as primary host. |
| **Supabase** | Backend-as-a-service (used with a static host) | **PostgreSQL (500 MB)** + Auth + Storage (1 GB) | Free HTTPS | 500 MB DB, 5 GB egress/mo, 1 GB storage, 50k MAU auth, 500k edge function invocations/mo, 200 realtime conns | **Projects pause after 7 days of inactivity** (data preserved). Free tier is per-project; no backups on free. |
| **Neon** | Serverless Postgres only | Postgres (0.5–1 GB storage, 100 CU-h/mo) | Free HTTPS | 100 CU-hours/mo, 0.5–1 GB storage/project, up to 100 projects | Scales to zero (idle suspension); no auth/storage/edge functions — needs a separate backend. |

## 3. Recommendation

**Primary stack: Cloudflare Pages (static frontend) + Cloudflare Workers/Pages Functions (thin API layer) is tempting for "unlimited bandwidth", but its 10 ms function CPU cap makes a Zod-validated + file-upload + Supabase-backed quote API unreliable.**

**Selected combination: Next.js on Vercel-style hosting is risky for a commercial site (ToS), so the safest free, commercial-use-permitted combination is:**

> **Netlify (or Cloudflare Pages) for the Next.js static export + API routes** is not ideal either, because Next.js API routes need a Node runtime.

**Therefore the architecture chosen is:**

> ### **Cloudflare Pages (frontend) + Supabase free tier (database, auth, storage, edge functions)**
> - Frontend: **static-exported Next.js** served by Cloudflare Pages → unlimited bandwidth, no monthly pause risk for the site itself.
> - Backend: **Supabase** (Postgres 500 MB, Storage 1 GB, Auth, Edge Functions 500k/mo) → handles quote storage, admin auth, file uploads.
> - Email: **Resend free tier** (3,000 emails/mo, 100/day) → quote notifications. Falls back gracefully to dashboard-only if not configured.

**Wait — one correction.** A static export removes API routes from Cloudflare Pages. The quote form then calls **Supabase Edge Functions directly** (secure, rate-limited, server-side) instead of Next.js API routes. This is the correct architecture for this hosting choice:

- **Frontend**: Next.js (static export) → Cloudflare Pages — unlimited bandwidth, custom domain, free SSL.
- **Backend**: Supabase Edge Functions (TypeScript, deployed with Supabase CLI) — Postgres, Storage, Auth, RLS.
- **Email**: Resend (optional, free tier) via Edge Function.
- **Alternative**: If the user prefers a single deploy target, Next.js on **Vercel Hobby** also works but is limited to non-commercial use per ToS — **not recommended for a commercial brand**. Netlify Free is commercial-allowed with adequate limits; it is the documented fallback.

## 4. Honest limitations of the free architecture

1. **Nothing is truly "unlimited and permanent".** Providers can change free tiers at any time.
2. **Supabase free projects pause after 7 days of inactivity** — an occasional visitor re-activates the project automatically; heavy inactivity can mean the quote form is offline until it wakes (first request after pause has a longer cold start).
3. **Supabase storage is 1 GB** — quote attachments must be small and retention-managed.
4. **Supabase bandwidth 5 GB/mo** — fine for this site's traffic scale.
5. **Resend free tier**: 100 emails/day, 3,000/month — sufficient; over-limit emails simply fail, the inquiry is still stored in the database.
6. **Domain name is not free** — registering `adihash.com` (or similar) is a separate annual fee (typically ~$10–$15/yr for a .com). This cost is unavoidable for a commercial brand and is **not** part of hosting.
7. **No automated backups on Supabase free** — a manual `pg_dump` export routine is documented in `docs/BACKUP.md`.

## 5. Scaling path (documented, no action now)

- Supabase free → Pro ($25/mo): removes pause, 8 GB DB, 100 GB storage.
- Cloudflare Pages → Cloudflare Workers KV/D1 or a VPS if function needs grow.
- Domain: keep the same; only the backend moves.
- The codebase is framework-standard, so migration to any Node host (VPS, Docker) is a config change, not a rewrite.
