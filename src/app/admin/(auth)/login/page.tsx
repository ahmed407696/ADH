'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Lock, LogIn, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { Logo } from '@/components/brand/Logo';
import { site } from '@/data/site';

function AdminLoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') || '/admin/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setError('Invalid email or password. Please try again.');
      return;
    }
    if (data.user?.user_metadata?.is_admin !== true) {
      await supabase.auth.signOut();
      setError('This account does not have administrator access.');
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <div className="relative min-h-[80vh] overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-brand-radial" aria-hidden />
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand/15 blur-[120px]" aria-hidden />

      <div className="relative mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-5 py-20">
        <div>
          <Link href="/" className="inline-flex">
            <Logo variant="light" />
          </Link>
          <div className="mt-10 rounded-3xl border border-ink-border bg-ink-soft/80 p-8 shadow-card backdrop-blur">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <Lock className="h-6 w-6" aria-hidden />
            </div>
            <h1 className="mt-5 text-center font-display text-2xl font-bold text-white">Admin sign in</h1>
            <p className="mt-2 text-center text-sm text-silver/60">
              Manage inquiries and content securely.
            </p>

            {error && (
              <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-center text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-silver">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-silver">Password</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Signing in…
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" aria-hidden />
                    Sign in
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 flex items-start gap-2 rounded-xl bg-ink-card p-3.5 text-xs leading-relaxed text-silver/55">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
              Access is restricted to authorized administrators. Credentials are stored
              hashed (Argon2id) — never in code.
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-silver/45">
            Admin access requires a Supabase account with the <code className="rounded bg-ink-card px-1.5 py-0.5">is_admin</code> flag.
            Contact your developer for setup. ·{' '}
            <Link href="/" className="text-brand hover:text-brand-bright">Back to website</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    // useSearchParams() requires a Suspense boundary under static export.
    <Suspense fallback={null}>
      <AdminLoginForm />
    </Suspense>
  );
}
