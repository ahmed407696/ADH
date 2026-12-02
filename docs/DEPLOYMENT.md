# ADI HASH — Deployment Guide

This guide deploys the complete system **free of recurring hosting costs**:

- **Frontend** → Cloudflare Pages (static export — unlimited bandwidth, free SSL)
- **Backend** → Supabase free tier (database, auth, storage, Edge Functions)
- **Email** → Resend free tier (optional)

Prerequisites: a GitHub account, a Cloudflare account, a Supabase account,
and (optionally) a Resend account. All are free to start.

---

## PHASE A — Supabase backend (do this first)

### A1. Create the Supabase project

1. Sign up at **https://app.supabase.com** (free).
2. Create a new project (name it `adi-hash`, region: nearest to your market —
   **Africa/Europe** is a good choice for Tunisia/North Africa traffic).
3. Note the project URL and anon key:
   **Project Settings → API**:
   - `Project URL`: `https://<project-ref>.supabase.co`
   - `anon public key`: copy it.

### A2. Apply the database schema

In the Supabase dashboard → **SQL Editor**, run the contents of
`supabase/migrations/0001_init.sql`. This creates:

- `quotes` (quotation + contact inquiries)
- `audit_log` (admin actions)
- `products` (optional DB-mode catalogue)
- Row Level Security policies (admin-only access)

### A3. Deploy the Edge Functions

Install the Supabase CLI: `npm install -g supabase`

```bash
cd adi-hash

# Link to your project (you will be asked for the project ref)
supabase init            # creates supabase/config.toml (already present)
supabase link --project-ref <your-project-ref>

# Start the local Supabase stack (optional but recommended for a first test)
supabase start
#   Local API:  http://localhost:5432
#   Dashboard:  http://localhost:5433
#   Auth:       http://localhost:5434

# Deploy the Edge Functions to the cloud project
supabase functions deploy
```

### A4. Add the secrets (server-side)

In the Supabase dashboard → **Functions → Settings → Secrets**, add:

| Secret | Value |
|---|---|
| `SUPABASE_URL` | your project URL, e.g. `https://abc123.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | the **service_role** key from Project Settings → API |
| `RESEND_API_KEY` | (optional) Resend API key for email notifications |
| `QUOTE_NOTIFICATION_FROM` | (optional) `ADI HASH <quotes@yourdomain.com>` |

> The service-role key grants full database access. It exists **only inside the
> Edge Functions** — never in the frontend bundle, never in GitHub.

### A5. Create the storage bucket

The `uploads/sign` function creates the private `quote-attachments` bucket
automatically on the first upload. You can also create it manually:
**Storage → New bucket → `quote-attachments` → Private** (no public access).

### A6. Create the first admin user

Follow **docs/ADMIN.md** — create your own admin credentials; no default
passwords exist anywhere in this codebase.

---

## PHASE B — Cloudflare Pages (frontend)

### B1. Push the code to GitHub

1. Create a private or public repository on GitHub: `adi-hash`.
2. Commit all files **except** `node_modules`, `.env*`, and `out/`
   (`.gitignore` already excludes them).
3. Push: `git push origin main`.

### B2. Create the Cloudflare Pages project

1. In the Cloudflare dashboard → **Pages → Create project**.
2. Connect the GitHub repository, select the `adi-hash` repo and the main branch.
3. Configure the build:

   | Field | Value |
   |---|---|
   | Framework preset | **Next.js** |
   | Build command | `npm run build` |
   | Output directory | `out` |

4. **Build environment variables** (critical — `NEXT_PUBLIC_*` vars are baked in at
   build time):

   | Variable | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://<project-ref>.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your anon key |
   | `NEXT_PUBLIC_API_BASE` | `https://<project-ref>.supabase.co/functions` |
   | `PRODUCTS_SOURCE` | `file` (or `db` if using the DB catalogue) |

5. Deploy. Cloudflare builds and serves the static site on
   `<project>.pages.dev` with free HTTPS.

### B3. Custom domain + HTTPS

1. In Pages → **Custom domains**, add your domain (e.g. `www.adihash.com`).
2. Follow Cloudflare's DNS instructions (they provide the records to add at your
   registrar). SSL is provisioned automatically — **no certificate cost**.
3. Enable **Always Use HTTPS** in the domain settings.

> A domain registration itself is **not free** (typically ~$10–15/year for a
> `.com`). That is the only recurring cost in this architecture.

### B4. Verify after deploy

- Home page, products, quote form, contact form all load over HTTPS.
- Submit a test quote → you receive a reference number and a confirmation page.
- Check the Supabase dashboard → the inquiry appears in the `quotes` table.
- Log into `/admin/` with your admin account → the inquiry is visible.
- Check `robots.txt`, `sitemap.xml`, and page metadata in the browser.

---

## PHASE C — Alternatives & fallbacks

- **Netlify**: same build (`npm run build`, output `out`), commercial use allowed.
  Set the same build env vars. Use if Cloudflare Pages is unavailable in your region.
- **GitHub Pages**: works for the static frontend only (no API on Pages). The
  backend still lives on Supabase — GitHub Pages is a valid frontend host.
- **Vercel**: NOT recommended for this commercial site — the free Hobby plan's
  Terms restrict use to personal/non-commercial projects.
- **Scaling later**: Supabase free → Pro ($25/mo) removes the pause and raises
  limits. The code does not change — only env vars and the plan.

## PHASE D — Maintenance redeploy

Every push to the main branch rebuilds and redeploys automatically. After editing
content files (`src/data/*.ts`), push the change and Cloudflare rebuilds — no
manual steps. See `docs/MAINTENANCE.md`.
