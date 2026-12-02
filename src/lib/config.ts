/**
 * ADI HASH — runtime configuration (frontend)
 * ─────────────────────────────────────────────
 * Centralized runtime settings. All values come from environment
 * variables documented in .env.example.
 */

function required(name: string, fallback = ''): string {
  const value = process.env[name] ?? fallback;
  return value;
}

/** Supabase URL + anon key (public, safe for browsers). */
export const supabaseUrl = required('NEXT_PUBLIC_SUPABASE_URL');
export const supabaseAnonKey = required('NEXT_PUBLIC_SUPABASE_ANON_KEY');

/** Base URL for Edge Functions. */
export const apiBase = (
  process.env.NEXT_PUBLIC_API_BASE ||
  (supabaseUrl ? `${supabaseUrl.replace(/\/+$/, '')}/functions` : 'http://localhost:5432/functions')
).replace(/\/+$/, '');

/**
 * Product catalogue source:
 * - 'file' (default): read from src/data/products.ts — zero setup
 * - 'db': read from the Supabase products table (admin-managed)
 */
export const productsSource: 'file' | 'db' =
  process.env.PRODUCTS_SOURCE === 'db' ? 'db' : 'file';

/** Whether backend services are configured. */
export const isBackendConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const appEnv = {
  isProd: process.env.NODE_ENV === 'production',
  isDev: process.env.NODE_ENV !== 'production',
};
