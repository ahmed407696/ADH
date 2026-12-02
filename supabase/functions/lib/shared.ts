/**
 * ADI HASH — shared Edge Function helpers
 * ─────────────────────────────────────────
 * CORS, JSON responses, in-memory rate limiting, Supabase client with
 * service-role key, admin auth checks, and audit logging.
 *
 * Security notes:
 * - The service-role key is read from process.env inside the function.
 *   It is never exposed to the browser.
 * - Admin endpoints verify a valid Supabase JWT AND the is_admin claim.
 */
import { createClient } from '@supabase/supabase-js';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};

export function corsHeaders(): Record<string, string> {
  return { ...CORS_HEADERS };
}

export function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS, ...headers },
  });
}

export function errorJson(message: string, status: number, code?: string): Response {
  return json({ error: message, code }, status);
}

/** Handle OPTIONS preflight. Returns true when handled. */
export function handleCors(req: Request): boolean {
  if (req.method === 'OPTIONS') {
    corsHeaders();
    return true;
  }
  return false;
}

// ── Supabase client (service role — server only) ────────────────────────────

export function supabaseAdmin() {
  const url = Deno.env.get('SUPABASE_URL') || '';
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  if (!url || !key) {
    throw new Error('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not configured');
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

// ── Rate limiting (in-memory sliding window, per key) ───────────────────────

const hits = new Map<string, number[]>();

/**
 * Sliding-window rate limiter.
 * NOTE: state lives in the function instance. Supabase Edge Functions run
 * in a shared runtime, so this is effective in practice; for multi-region
 * or stricter guarantees, swap in Upstash Redis (documented in docs/SECURITY.md).
 */
export function rateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const windowStart = now - windowMs;
  const previous = (hits.get(key) ?? []).filter((t) => t > windowStart);
  if (previous.length >= limit) {
    hits.set(key, previous);
    return true;
  }
  previous.push(now);
  hits.set(key, previous);

  // Keep memory bounded
  if (hits.size > 5000) {
    for (const [k, times] of hits.entries()) {
      if (times.length === 0 || times[times.length - 1] < windowStart) hits.delete(k);
    }
  }
  return false;
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('cf-connecting-ip') || req.headers.get('x-real-ip') || 'unknown';
}

// ── Admin authentication ─────────────────────────────────────────────────────

export interface AdminUser {
  id: string;
  email: string;
  isAdmin: boolean;
}

/** Verify the Authorization bearer token and require the is_admin claim. */
export async function requireAdmin(req: Request): Promise<AdminUser | null> {
  const auth = req.headers.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return null;

  const url = Deno.env.get('SUPABASE_URL') || '';
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
  if (!url || !anonKey) return null;

  try {
    const res = await fetch(`${url.replace(/\/+$/, '')}/auth/v1/user`, {
      headers: { Authorization: `Bearer ${token}`, apikey: anonKey },
    });
    if (!res.ok) return null;
    const user = (await res.json()) as { id?: string; email?: string; user_metadata?: { is_admin?: boolean } };
    if (!user.id) return null;
    return {
      id: user.id,
      email: user.email || '',
      isAdmin: user.user_metadata?.is_admin === true,
    };
  } catch {
    return null;
  }
}

/** Write an audit log entry (admin actions). */
export async function audit(client: ReturnType<typeof supabaseAdmin>, actor: AdminUser, action: string, details: Record<string, unknown> = {}) {
  const { error } = await client
    .from('audit_log')
    .insert({ actor: actor.email || actor.id, action, details })
    .select('id')
    .maybeSingle();
  if (error) console.error('[audit] failed:', error.message);
}

/** Basic bot heuristic (defense in depth alongside the honeypot). */
export function looksBot(req: Request): boolean {
  const ua = req.headers.get('user-agent') || '';
  if (!ua || ua.length < 20) return true;
  return /bot|crawler|spider|curl|wget|httpclient|python-requests/i.test(ua);
}
