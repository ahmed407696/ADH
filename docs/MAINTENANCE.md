# ADI HASH — Maintenance Guide

The site is designed so a non-developer can update content in a few places.

## 1. Update text & SEO (no code changes)

All site content lives in **`src/data/site.ts`**:

| What | Where in `site.ts` |
|---|---|
| Company name, tagline, contact email/phone/WhatsApp, address | `site`, `contact` |
| Hero headline & subtext | `hero` |
| Homepage sections, advantages, industries, CTA text | `features`, `advantages`, `industries`, `cta` |
| Footer links & text | `footer` |
| FAQ content | `faqs` |
| SEO meta (default title, description, keywords) | `seo` |
| Privacy policy text | `privacy` |

Edit → commit → push → Cloudflare rebuilds automatically.

## 2. Update the product catalogue

**`src/data/products.ts`** — each product is one object:

```ts
{
  slug: 'adi-h100',                 // URL: /products/adi-h100/
  name: 'ADI H-100 Industrial Generator',
  model: 'ADI H-100',
  category: 'industrial',            // 'diesel' | 'gas' | 'industrial' | 'residential'
  powerKva: 100,
  powerKw: 80,
  // ...all specifications, gallery, description, datasheetUrl
}
```

- **Renaming or re-slugging** a product updates its URL automatically.
- New products appear in the catalogue, homepage, filters, and sitemap after rebuild.
- **⚠️ Demo data**: the current entries are clearly-marked demonstration data —
  replace every field with real ADI HASH specifications before launch.
- Set `PRODUCTS_SOURCE=db` (Supabase) if you prefer managing products in the DB.

## 3. Update images

- Product / application / hero images live in **`public/images/`**.
- To add a photo: drop the file in the matching folder, then update the path in the
  relevant data file (`products.ts`, `applications.ts`, `site.ts`).
- **Placeholder SVGs** (files with "PLACEHOLDER" in them) must be replaced with real
  photography. When a real photo is ready, swap `.svg` → `.jpg` in the data file.
- Preferred sizes: hero ~1600×900, product images ~800×600.

## 4. Update the applications content

**`src/data/applications.ts`** — 8 application pages (industrial, construction,
agriculture, healthcare, commercial, telecommunications, infrastructure,
residential). Each has a headline, description, and bullet points.

## 5. Update resources & FAQs

- **`src/data/resources.ts`** — selection guides, maintenance guides, articles.
  Each has a title, summary, category, and full body text.
- **`src/data/site.ts` → `faqs`** — the FAQ page content.

## 6. Re-deploy after edits

Every push to the `main` branch triggers a Cloudflare Pages rebuild automatically.
No manual deployment steps.

## 7. Regular maintenance tasks

| Frequency | Task |
|---|---|
| Weekly | Review new inquiries in `/admin/`, update statuses |
| Monthly | Export inquiries to CSV (backup) — see `docs/BACKUP.md` |
| Quarterly | Check Supabase usage dashboard (DB, storage, bandwidth); check Resend email usage |
| Quarterly | Update dependencies: `npm outdated` → `npm update` → test → push |
| Before launch | Replace all placeholder data & images; review privacy policy |
| As needed | Manage admin users (grant/revoke `is_admin`) |

## 8. Changing the API / backend

- Edge Functions live in **`supabase/functions/`**. Deploy with:
  ```bash
  supabase link --project-ref <ref>
  supabase functions deploy
  ```
- Validation schemas are shared between client and server in **`shared/schema.ts`** —
  edit there, and both the frontend and Edge Functions use the new rules.
- Never edit the client validation to be looser than the server's; the server is
  always the authority.
