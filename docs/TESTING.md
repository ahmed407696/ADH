# ADI HASH — Testing Documentation

## What was actually tested

Everything listed below was executed on a locally running instance and **passed**.
No untested feature is claimed as working.

## 1. Automated unit tests (Vitest)

**16/16 passing** — `tests/schema.test.ts`

Run:
```bash
npm test          # = npx vitest run
```

Covered:
- Valid quote payload passes
- Missing required fields rejected
- Invalid email rejected
- Invalid reference format rejected
- Power fields coerce numbers, reject negatives
- Fuel / phase / voltage allowlists reject invalid values
- Honeypot field rejects filled values
- Attachment extension & content-type allowlists
- Attachment size limits
- Contact form validation

## 2. End-to-end API tests (local mock)

**13/13 passing** — run against the local API mock
(`npm run mock:api`, port 8787). The same requests are sent to the real Supabase
Edge Functions after deployment; the mock implements the identical contract.

| # | Test | Result |
|---|---|---|
| 1 | Health endpoint | ✅ |
| 2 | Valid quote submission → unique reference returned | ✅ |
| 3 | Lookup quote by valid reference | ✅ |
| 4 | Lookup with invalid reference → 422 | ✅ |
| 5 | Quote with missing name → 422 | ✅ |
| 6 | Honeypot filled → 422 | ✅ |
| 7 | Invalid email → 422 | ✅ |
| 8 | Second valid quote → 201 | ✅ |
| 9 | Rate limit → 429 on 6th submission (15-min window) | ✅ |
| 10 | Valid contact submission → 201 | ✅ |
| 11 | Contact honeypot → 422 | ✅ |
| 12 | Upload sign with valid PDF → 201 | ✅ |
| 13 | Upload sign with `.exe` → 422 (blocked) | ✅ |

## 3. Browser QA (manual, executed)

**Quote form full flow** (homepage → dedicated quote page):
- ✅ Step 1: model selection auto-fills power (ADI H-100 → 100 kVA / 80 kW);
  ADI H-250 selection
- ✅ Step 2: application selection (Industrial, Construction)
- ✅ Step 3: contact details + agreement consent
- ✅ Review step: full payload summary
- ✅ Submit → **confirmation page with unique reference**
  (`ADH-LKPS4FN9` observed)
- ✅ Reference tracking: entered reference → returns
  "Status: new · Model: ADI H-250"

**Pages smoke-tested:**
- ✅ Homepage — all sections render (hero, stats, categories, featured products,
  advantages, industries, quote form, footer)
- ✅ Products catalogue — grid, search, category filter ("Showing 1 generator"
  for gas), sorting
- ✅ Product detail page — full datasheet sections render; demo-data warning shown
- ✅ 404 page — returns 404 with a friendly message
- ✅ Admin login → redirects unauthenticated users to login

## 4. What is NOT yet tested (honest list)

- **Live Supabase backend** — no Supabase project is deployed yet; Edge Functions
  are verified against the mock, not a real Supabase instance.
- **Email notifications** — the Resend integration is coded; no Resend account
  is configured.
- **Admin dashboard against a live database** — tested for rendering/redirect;
  the full auth + RLS flow needs verification on the real project.
- **Real file uploads to Supabase Storage** — signed URL generation is tested via
  the mock; actual storage upload needs a live project.
- **Full Lighthouse / Core Web Vitals** — not run; the site is prerendered and
  lightweight, but numbers must be measured on the deployed site.
- **Mobile/cross-browser** — the layout is responsive by design; verify on real
  devices before launch.

## 5. How to run tests yourself

```bash
npm test                       # 16 unit tests
npm run mock:api               # start local API mock (port 8787)
# then run the e2e requests in the table above with curl
npm run build                  # production build — must exit 0
npm run build && node tools/static-server.mjs   # preview the built site (port 3000)
```
