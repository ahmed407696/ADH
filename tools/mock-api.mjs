/**
 * ADI HASH — LOCAL API MOCK (development / testing only)
 * ───────────────────────────────────────────────────────
 * Implements the same request/response contract as the Supabase Edge
 * Functions, backed by an in-memory store. Used to run end-to-end tests
 * of the quote & contact flows WITHOUT a Supabase account.
 *
 * Run:  npm run mock:api        (listens on http://localhost:8787)
 * Point the site at it:  NEXT_PUBLIC_API_BASE=http://localhost:8787
 *
 * ⚠️  NOT for production. Production uses the real Supabase Edge Functions.
 */
import { createServer } from 'node:http';

const PORT = process.env.MOCK_PORT ? Number(process.env.MOCK_PORT) : 8787;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

/** In-memory store mirroring the Supabase tables. */
const store = { quotes: new Map(), seq: 1 };

function json(data, status = 200) {
  return {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS },
    body: JSON.stringify(data),
  };
}

function reference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  const bytes = crypto.getRandomValues(new Uint32Array(8));
  for (let i = 0; i < 8; i++) out += alphabet[bytes[i] % alphabet.length];
  return `ADH-${out}`;
}

const hits = new Map();
function rateLimited(key, limit, windowMs) {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => t > now - windowMs);
  if (arr.length >= limit) {
    hits.set(key, arr);
    return true;
  }
  arr.push(now);
  hits.set(key, arr);
  return false;
}

function clientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'test-ip';
}

// Lightweight validation mirroring shared/schema.ts (server authority in prod)
function validateQuote(body) {
  if (!body || typeof body !== 'object') return 'Invalid request body.';
  if (body.website) return 'Spam detected';
  if (!body.fullName || body.fullName.trim().length < 2) return 'Please enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email || '')) return 'Enter a valid email address';
  if (!/^[+()\d\s-]{6,20}$/.test(body.phone || '')) return 'Enter a valid phone number';
  const kva = body.requiredPowerKva;
  const kw = body.requiredPowerKw;
  if ((kva === undefined || kva === '') && (kw === undefined || kw === '')) return 'Enter at least one power rating (kVA or kW).';
  const q = Number(body.quantity ?? 1);
  if (!Number.isInteger(q) || q < 1) return 'Quantity must be at least 1';
  return null;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const path = url.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, CORS);
    res.end();
    return;
  }

  try {
    // ── POST /quotes/new ──────────────────────────────────────────────────
    if (path === '/quotes/new' && req.method === 'POST') {
      if (rateLimited(`quote:${clientIp(req)}`, 5, 15 * 60 * 1000)) {
        const r = json({ error: 'Too many submissions from your connection. Please try again later.' }, 429);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      const body = await new Promise((resolve) => {
        let data = '';
        req.on('data', (c) => (data += c));
        req.on('end', () => {
          try {
            resolve(JSON.parse(data || '{}'));
          } catch {
            resolve(null);
          }
        });
      });
      const err = validateQuote(body);
      if (err) {
        const r = json({ error: err }, 422);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      const ref = reference();
      store.quotes.set(ref, { ...body, reference: ref, status: 'new', created_at: new Date().toISOString() });
      const r = json({ reference: ref, status: 'new', emailSent: false }, 201);
      res.writeHead(r.status, r.headers);
      return res.end(r.body);
    }

    // ── GET /quotes/lookup ────────────────────────────────────────────────
    if (path === '/quotes/lookup' && req.method === 'GET') {
      const ref = (url.searchParams.get('reference') || '').trim().toUpperCase();
      if (!/^ADH-[A-Z2-9]{8}$/.test(ref)) {
        const r = json({ error: 'Enter a valid reference number (e.g. ADH-1A2B3C4D).' }, 422);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      const quote = store.quotes.get(ref);
      if (!quote) {
        const r = json({ error: 'No inquiry found for this reference.' }, 404);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      const r = json({
        reference: quote.reference,
        status: quote.status,
        productModel: quote.productModel ?? null,
        createdAt: quote.created_at,
      });
      res.writeHead(r.status, r.headers);
      return res.end(r.body);
    }

    // ── POST /contact/new ────────────────────────────────────────────────
    if (path === '/contact/new' && req.method === 'POST') {
      if (rateLimited(`contact:${clientIp(req)}`, 5, 15 * 60 * 1000)) {
        const r = json({ error: 'Too many messages from your connection. Please try again later.' }, 429);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      const body = await new Promise((resolve) => {
        let data = '';
        req.on('data', (c) => (data += c));
        req.on('end', () => {
          try {
            resolve(JSON.parse(data || '{}'));
          } catch {
            resolve(null);
          }
        });
      });
      if (!body || !body.fullName || !body.email || !body.message) {
        const r = json({ error: 'Please complete the required fields correctly.' }, 422);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      if (body.website) {
        const r = json({ error: 'Spam detected' }, 422);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      const r = json({ status: 'received' }, 201);
      res.writeHead(r.status, r.headers);
      return res.end(r.body);
    }

    // ── POST /uploads/sign ───────────────────────────────────────────────
    if (path === '/uploads/sign' && req.method === 'POST') {
      const body = await new Promise((resolve) => {
        let data = '';
        req.on('data', (c) => (data += c));
        req.on('end', () => {
          try {
            resolve(JSON.parse(data || '{}'));
          } catch {
            resolve(null);
          }
        });
      });
      const allowed = [
        'application/pdf',
        'image/png',
        'image/jpeg',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/csv',
        'application/zip',
      ];
      if (!body || !body.name || !allowed.includes(body.contentType)) {
        const r = json({ error: 'This file type is not allowed.' }, 422);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      if (body.size > 10 * 1024 * 1024) {
        const r = json({ error: 'File size must be between 1 byte and 10 MB.' }, 422);
        res.writeHead(r.status, r.headers);
        return res.end(r.body);
      }
      const key = `mock-${Date.now()}${body.name.slice(body.name.lastIndexOf('.')).toLowerCase()}`;
      const r = json({ uploadUrl: `http://localhost:${PORT}/storage/${key}`, key }, 201);
      res.writeHead(r.status, r.headers);
      return res.end(r.body);
    }

    // ── Health ────────────────────────────────────────────────────────────
    if (path === '/health') {
      const r = json({ ok: true, store: store.quotes.size });
      res.writeHead(r.status, r.headers);
      return res.end(r.body);
    }

    const r = json({ error: 'Not found' }, 404);
    res.writeHead(r.status, r.headers);
    res.end(r.body);
  } catch (err) {
    const r = json({ error: 'Internal mock error' }, 500);
    res.writeHead(r.status, r.headers);
    res.end(r.body);
    console.error('[mock-api]', err);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[mock-api] ADI HASH local API mock listening on http://localhost:${PORT}`);
});
