# ADI HASH — Admin Dashboard Guide

The admin dashboard lets you **manage quotation inquiries**, track their status,
and export data — all behind secure authentication.

## 1. Access

- URL: `/admin/` (e.g. `https://www.adihash.com/admin/`)
- You must sign in with a Supabase account that has the **`is_admin` claim**.
- If you are not signed in or are not an admin, the page redirects you to `/admin/login`.

## 2. Creating the first admin (must be done once, by you)

**Option A — Sign in with GitHub or email (recommended)**
1. Sign in on the site at `/admin/login` with your Supabase account.
2. In the Supabase dashboard → **Authentication → Users**, find your account and
   set the user metadata `is_admin` to `true`:
   ```sql
   -- or via SQL Editor
   update auth.users
   set user_metadata = jsonb_set(user_metadata, 'is_admin', 'true'::jsonb)
   where email = 'you@yourcompany.com';
   ```
   Then sign out and back in — the admin dashboard unlocks.

**Option B — Create a dedicated admin**
```sql
-- creates a user with an admin metadata flag (password set via the dashboard
-- or by emailing the user a magic link)
insert into auth.users (email, user_metadata)
values ('admin@adihash.com', jsonb_build_object('is_admin', true))
on conflict (email) do nothing;
```

> There is **no default password** anywhere in this codebase. The admin account
> is created by the owner on their own Supabase project.

## 3. Managing inquiries (daily use)

The **Inquiries** page (`/admin/`) lists every quotation request:

| Action | How |
|---|---|
| **Search** | Type a name, email, company, or reference in the search box |
| **Filter by status** | Click a status chip: `new`, `in_review`, `quoted`, `won`, `lost`, `archived` |
| **Sort** | Click column headers to sort by newest, oldest, name, email, company |
| **View details** | Click **View details** — full specs, attachments, contact info |
| **Change status** | On the detail page, click a status button; each change is logged in the audit log |
| **Download attachment** | Click the attachment filename (time-limited secure signed URL) |
| **Export** | Click **Export inquiry as CSV** on the detail page |
| **Reply** | Click **Email reply** — opens your mail client with a pre-filled draft |

**Status workflow**
`new` → `in_review` → `quoted` → `won` / `lost` → `archived`

## 4. Managing products (optional)

The catalogue is served from `src/data/products.ts` by default (no setup needed).
For a database-backed catalogue:

1. In the Supabase dashboard, create a `products` table (the migration already
   provides the schema and policies).
2. Set `PRODUCTS_SOURCE=db` in the Cloudflare Pages build environment.
3. Use the admin `products` function to create, update, and delete products
   (`list`, `upsert`, `delete` endpoints, admin-only).

For most sites, **keeping the catalogue in `src/data/products.ts`** is simpler and
faster — it is the recommended approach.

## 5. Managing admin users

- Grant admin: set `is_admin: true` in the user's Supabase metadata.
- Revoke admin: set `is_admin: false` (changes take effect on the next admin API
  call — the JWT claim is re-checked server-side each time).
- Review the **audit log** to see who changed what.

## 6. Good practices

- Use a strong, unique admin password; enable 2FA on your Supabase account.
- Use a dedicated admin email (not a shared/personal inbox).
- Review the audit log weekly.
- Export inquiries to CSV periodically for your own records (also follows
  `docs/BACKUP.md`).
