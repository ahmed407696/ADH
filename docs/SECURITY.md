# ADI HASH — Security Documentation

Security is built into the architecture from the start. This document describes
every control and how to verify it.

## 1. Threat model & defenses

### Input validation & injection (XSS / SQLi)
- **Zod schemas** in `shared/schema.ts` validate every user input on the server
  (Edge Functions are the authority) and on the client (UX only).
- React escapes all rendered output — user input is never rendered as HTML.
- All database access goes through **Supabase PostgREST**, which uses
  parameterized queries. There is **no string-concatenated SQL anywhere**.
- Text fields are length-capped and whitespace-normalized before storage.

### Spam & abuse protection
- **Honeypot field** (`website`): a hidden input that must stay empty; bots that
  fill it are rejected (schema-level `refine` + server check).
- **Rate limiting**: sliding-window limiter per IP on every form endpoint
  (5 submissions / 15 min for quote & contact, 20 lookups/15 min, 20 uploads/15 min).
- **Bot heuristic**: requests with empty or script-like User-Agents are rejected.
- **Duplicate detection**: identical payloads from the same email within 10 minutes
  are rejected with a 409.
- Optional: **Cloudflare Turnstile** secret (`TURNSTILE_SECRET_KEY`) can be added
  for stronger bot protection (free).

### File upload security
- Allowed types enforced by **both extension and MIME type** (shared allowlist).
- Size cap: **10 MB per file, 5 files max** (client + server).
- Filenames are **server-generated UUIDs** — the original name is never used on
  storage, preventing path traversal / executable naming tricks.
- Uploads go to a **private** Supabase Storage bucket via **signed URLs** (10-min
  expiry) — files are never publicly readable.
- Executable/script content types are blocked at both client and server.

### Authentication & admin access
- **Supabase Auth** with Argon2id password hashing (managed by Supabase).
- **No hardcoded credentials** anywhere. The first admin is created by the owner.
- Admin API endpoints verify a valid JWT **and** the `is_admin` claim server-side.
- **Row Level Security**: `quotes`, `audit_log`, and `products` tables are
  admin-only for authenticated users; anonymous visitors never query them directly.
- **Session security**: tokens are sent as Bearer headers; the client store is
  scoped to the browser; sign-out is enforced on the client guard.
- **Brute force**: Supabase Auth's built-in rate limiting applies to sign-in;
  Edge Functions add IP-level limits on top.

### Data protection & privacy
- Customer inquiries are **never** publicly exposed. The public reference lookup
  returns only `status`, `product_model`, and `created_at` — never contact details.
- Only necessary fields are collected (name, company, email, phone, country,
  technical details).
- All traffic over **HTTPS**; database connections encrypted.
- **Privacy policy placeholder** at `/privacy/` — review legally before launch.
- Data retention: delete inquiries per your policy from the admin dashboard or SQL.

### Infrastructure & secrets
- Secrets live **only** in Supabase Function Secrets and build-time env — never in
  source code, never committed to GitHub (`.gitignore` excludes `.env*`).
- **Security headers** (Cloudflare `_headers`): Content-Security-Policy,
  Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options,
  Referrer-Policy, Permissions-Policy.
- CORS on Edge Functions is scoped to the needed methods/headers.
- **Audit log** records every status change and admin action (`audit_log` table).

## 2. Security review checklist (before launch)

- [ ] Run `npm test` — validation & reference logic unit tests pass.
- [ ] Confirm no `.env*` files are committed (`git status` clean of them).
- [ ] Confirm `SUPABASE_SERVICE_ROLE_KEY` is only in Supabase Function Secrets.
- [ ] Create the admin account with a strong unique password (no defaults).
- [ ] Verify a quote submission stores data and the public lookup leaks nothing.
- [ ] Verify an invalid/malicious submission is rejected (honeypot, bad email, huge file).
- [ ] Check security headers with a browser dev-tools response inspection.
- [ ] Review the privacy policy with a legal professional.
- [ ] Enable Cloudflare Turnstile if stronger bot protection is needed.
- [ ] Document the data-retention/deletion procedure for your jurisdiction.

## 3. Known limitations (honest)

- The rate limiter is in-memory inside the Edge Function runtime. It is effective
  in practice on Supabase's shared runtime; for strict multi-region guarantees,
  swap in Upstash Redis (free tier available) — the interface is one function.
- Supabase free tier has no automated backups — follow `docs/BACKUP.md`.
- Resend email is best-effort: if the free quota is exceeded, submissions still
  succeed and are visible in the admin dashboard; only the email notification fails.
