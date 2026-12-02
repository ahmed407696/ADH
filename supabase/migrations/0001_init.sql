-- ─────────────────────────────────────────────────────────────────────────
-- ADI HASH — initial schema (Supabase Postgres)
-- Run via: supabase db push   (or paste into SQL Editor)
-- ─────────────────────────────────────────────────────────────────────────

create extension if not exists "pgcrypto";

-- ── Quotation / inquiry requests ──────────────────────────────────────────
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  product_id text,
  product_model text,

  required_power_kva numeric(8,2),
  required_power_kw  numeric(8,2),
  voltage text,
  frequency text,
  phase text,
  fuel_type text,
  quantity integer not null default 1,
  application text,
  installation_location text,
  technical_requirements text,

  -- Attachments stored in the private quote-attachments Storage bucket.
  -- Never exposed publicly. [{ name, key, size, contentType }]
  attachments jsonb not null default '[]'::jsonb,

  full_name text not null,
  company text,
  email text not null,
  phone text not null,
  country text,
  message text,

  -- new | in_review | quoted | won | lost | archived
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists quotes_status_idx on public.quotes (status);
create index if not exists quotes_created_idx on public.quotes (created_at desc);

-- ── Audit log for administrative actions ─────────────────────────────────
create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor text,
  action text not null,           -- e.g. quote_status_change, login
  entity text,
  entity_id text,
  details jsonb,
  created_at timestamptz not null default now()
);

-- ── Optional product catalogue (used when PRODUCTS_SOURCE=db) ────────────
-- In file mode (default), products are read from src/data/products.ts.
-- In db mode, the admin dashboard manages rows in this table.
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  model_number text,
  category text not null,
  power_kva numeric(8,2),
  power_kw numeric(8,2),
  voltage text,
  frequency text,
  phase text,
  engine_manufacturer text,
  alternator_manufacturer text,
  fuel_type text,
  cooling_system text,
  noise_level_db numeric(6,1),
  dimensions text,
  weight_kg numeric(8,2),
  description text,
  datasheet_url text,
  image_url text,
  gallery text[] default '{}',
  is_featured boolean not null default false,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Row Level Security ────────────────────────────────────────────────────
-- Quotes and audit logs are admin-only. Anonymous visitors never query
-- them directly — they go through Edge Functions (service role).

alter table public.quotes enable row level security;
alter table public.audit_log enable row level security;
alter table public.products enable row level security;

-- Admins are users with the `is_admin` claim in their auth metadata.
-- Grant admins full access to quotes + audit log.
create policy "admins read quotes"
  on public.quotes for select
  to authenticated
  using (auth.jwt() ->> 'is_admin') = 'true';

create policy "admins write quotes"
  on public.quotes for all
  to authenticated
  using (auth.jwt() ->> 'is_admin') = 'true'
  with check (auth.jwt() ->> 'is_admin') = 'true');

create policy "admins read audit"
  on public.audit_log for select
  to authenticated
  using (auth.jwt() ->> 'is_admin') = 'true';

create policy "admins manage products"
  on public.products for all
  to authenticated
  using (auth.jwt() ->> 'is_admin') = 'true'
  with check (auth.jwt() ->> 'is_admin') = 'true';

-- ── Private storage bucket for quote attachments ─────────────────────────
-- Created programmatically by the Edge Functions on first deploy
-- (see supabase/functions/lib/storage.ts) so it works with `supabase db push`.
-- Manual alternative: create bucket "quote-attachments" (private) in the
-- Supabase dashboard → Storage.

-- ── First admin user (DO THIS ONCE, manually) ─────────────────────────────
-- Never commit credentials. After creating your own admin, delete this block.
-- Replace the placeholder email/password, then run in SQL Editor:
--
--   insert into auth.users (email, encrypted_password, email_confirmed_at)
--   values ('you@adihash.example', encode(digest('CHANGE_ME_STRONG_PASSWORD', 'sha256'), 'hex'), now());
--
-- The password above is stored via Supabase's password hashing when created
-- through the dashboard; for CLI creation use:
--   supabase auth signup --email you@adihash.example
-- and set a strong password, then grant admin via:
--   update auth.users set raw_user_meta_data = jsonb_set(raw_user_meta_data, '{is_admin}', '"true"')
--   where email = 'you@adihash.example';
