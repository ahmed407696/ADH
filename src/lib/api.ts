'use client';

/**
 * ADI HASH — API client
 * ─────────────────────────────────────────────────────────────────────────
 * All dynamic calls go to Supabase Edge Functions. The frontend never
 * touches the database directly; it never sees secrets.
 */
import { apiBase } from './config';

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(message: string, status: number, code: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  /** Attach the Supabase auth token (admin calls). */
  withAuth?: boolean;
}

async function call<T>(fn: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (options.withAuth) {
    const { supabase } = await import('./supabase/client');
    const { data } = await supabase.auth.getSession();
    if (data.session?.access_token) {
      headers.Authorization = `Bearer ${data.session.access_token}`;
    }
  }

  let res: Response;
  try {
    res = await fetch(`${apiBase}/${fn}`, {
      method: options.method ?? 'POST',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw err;
    throw new ApiError('Network error — please check your connection and try again.', 0, 'network_error');
  }

  let data: unknown = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    const message =
      (data as { error?: string } | null)?.error ||
      (typeof data === 'string' ? data : '') ||
      `Request failed (${res.status})`;
    throw new ApiError(message, res.status, 'api_error');
  }

  return data as T;
}

// ── Public endpoints ───────────────────────────────────────────────────────

/** Create a quotation request. Returns { reference, status }. */
export function createQuote(payload: unknown, signal?: AbortSignal) {
  return call<{ reference: string; status: string }>('quotes/new', { method: 'POST', body: payload, signal });
}

/** Public lookup of a submission by its unique reference. */
export function lookupQuote(reference: string, signal?: AbortSignal) {
  return call<{ reference: string; status: string; createdAt: string; productModel: string | null }>(
    `quotes/lookup?reference=${encodeURIComponent(reference)}`,
    { method: 'GET', signal },
  );
}

/** Contact page submission. */
export function createContact(payload: unknown, signal?: AbortSignal) {
  return call<{ status: string }>('contact/new', { method: 'POST', body: payload, signal });
}

/** Request a signed upload URL for one attachment. */
export function signUpload(file: { name: string; size: number; contentType: string }, signal?: AbortSignal) {
  return call<{ uploadUrl: string; key: string }>('uploads/sign', {
    method: 'POST',
    body: file,
    signal,
  });
}

// ── Admin endpoints (authenticated) ─────────────────────────────────────────

export interface QuoteRecord {
  id: string;
  reference: string;
  product_model: string | null;
  quantity: number;
  status: string;
  full_name: string;
  company: string | null;
  email: string;
  phone: string;
  country: string | null;
  created_at: string;
  application: string | null;
}

export interface QuoteListResponse {
  quotes: QuoteRecord[];
  total: number;
}

export function listQuotes(params: { status?: string; search?: string } = {}, signal?: AbortSignal) {
  const qs = new URLSearchParams();
  if (params.status && params.status !== 'all') qs.set('status', params.status);
  if (params.search) qs.set('search', params.search);
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  return call<QuoteListResponse>(`quotes/list${suffix}`, { method: 'GET', withAuth: true, signal });
}

export function getQuote(id: string, signal?: AbortSignal) {
  return call<QuoteRecord & Record<string, unknown>>(`quotes/get?id=${encodeURIComponent(id)}`, {
    method: 'GET',
    withAuth: true,
    signal,
  });
}

export function updateQuoteStatus(id: string, status: string) {
  return call<{ status: string }>(`quotes/status`, { method: 'PATCH', withAuth: true, body: { id, status } });
}

export function listProductsDb(signal?: AbortSignal) {
  return call<unknown[]>('products/list', { method: 'GET', withAuth: true, signal });
}

export function upsertProductDb(product: unknown) {
  return call<{ id: string }>('products/upsert', { method: 'POST', withAuth: true, body: product });
}

export function deleteProductDb(id: string) {
  return call<{ ok: boolean }>(`products/delete?id=${encodeURIComponent(id)}`, { method: 'DELETE', withAuth: true });
}
