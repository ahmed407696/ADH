# ADI HASH — Backup & Recovery

## Why this matters

The Supabase **free tier does not include automated backups**. If you delete
data or a project is paused/suspended, recovering without a backup is difficult.

## What to back up

| Data | Where | How often |
|---|---|---|
| **Quotation inquiries** (quotes + attachments) | `quotes` table + Storage | Monthly (or after each significant campaign) |
| **Audit log** | `audit_log` table | Monthly |
| **Product catalogue (DB mode)** | `products` table | After each catalogue change |
| **Site content** | `src/data/*.ts` (in Git) | Every commit (Git is the version backup) |
| **Configuration & env** | Cloudflare Pages env, Supabase secrets | After any change |

## 1. Back up inquiries (SQL)

In the Supabase dashboard → **SQL Editor**:

```sql
-- Export the full inquiry list as CSV-ready JSON
select * from quotes order by created_at desc;
```

Copy the result, or use the admin dashboard → **Export inquiry as CSV** for single
records. For bulk export:

```sql
copy (select id, reference, created_at, status, product_model,
       name, email, phone, company, country, application, notes
       from quotes order by created_at)
to stdout with csv header;
```

Save the output to a dated file (e.g. `quotes-2026-11-28.csv`) in a secure location.

## 2. Back up attachments (Storage)

1. In the Supabase dashboard → **Storage → Buckets → quote-attachments**.
2. Download or export the objects you need. (Storage supports object listing and
   download; for a full backup, use `supabase storage` CLI or the dashboard.)
3. Keep attachments alongside the CSV export.

## 3. Back up the site content

- **The entire frontend and all content are in Git.** Commit and push regularly.
- Git history is your versioned backup of `src/data/*.ts`, config, and code.
- Push to GitHub — GitHub itself provides version history.

## 4. Restore

**Frontend:** `git checkout <commit>` → push → Cloudflare rebuilds.
**Data:** re-import the CSV into the `quotes` table:

```sql
copy quotes (id, reference, created_at, status, product_model,
             name, email, phone, company, country, application, notes)
from '/path/to/file.csv' with csv header;
```

## 5. Recommendations

- [ ] Set a recurring calendar reminder to export inquiries monthly.
- [ ] Store backups in a **separate** secure location (not the same Supabase project).
- [ ] If inquiries are business-critical, consider upgrading Supabase to Pro
  ($25/mo) which includes automated daily backups — the code does not change.
- [ ] Enable 2FA on your Supabase, Cloudflare, and GitHub accounts.
