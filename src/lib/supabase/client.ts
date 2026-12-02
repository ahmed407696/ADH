'use client';

/**
 * ADI HASH — browser Supabase client (lazy)
 * ────────────────────────────────────────────
 * The client is created on first use, so the static build never needs
 * credentials at build time. The anon key is public by design; security
 * is enforced by Row Level Security policies and Edge Functions. Never
 * put the service-role key in frontend code.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { supabaseAnonKey, supabaseUrl, isBackendConfigured } from '../config';

let client: SupabaseClient | null = null;

function getSupabase(): SupabaseClient {
  if (!isBackendConfigured) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (see .env.example).',
    );
  }
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return client;
}

/**
 * Proxy that forwards every property to the lazily-created client, so
 * callers can use `supabase.auth.signInWithPassword()` etc. without the
 * client being constructed at module load.
 */
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const real = getSupabase() as unknown as Record<PropertyKey, unknown>;
    return real[prop];
  },
});
