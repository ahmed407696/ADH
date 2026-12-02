'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LogOut, ExternalLink, ShieldCheck } from 'lucide-react';
import { AdminGuard } from '@/components/admin/AdminGuard';
import { Logo } from '@/components/brand/Logo';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

function AdminChrome({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    await supabase.auth.signOut();
    router.replace('/admin/login/');
  }

  return (
    <div className="min-h-screen bg-silver">
      <AdminGuard>
        <header className="sticky top-0 z-40 border-b border-ink-border bg-ink/95 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <Logo variant="light" hideWordmark />
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-white">ADI HASH Admin</p>
                <p className="flex items-center gap-1 text-[11px] text-silver/50">
                  <ShieldCheck className="h-3 w-3 text-brand" aria-hidden /> Secure dashboard
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink-border px-3 py-2 text-xs font-semibold text-silver/80 transition-colors hover:border-brand hover:text-brand"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                View site
              </Link>
              <button
                type="button"
                onClick={signOut}
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink-border px-3 py-2 text-xs font-semibold text-silver/80 transition-colors hover:border-red-500 hover:text-red-500"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden />
                Sign out
              </button>
            </div>
          </div>
        </header>
        {children}
      </AdminGuard>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminChrome>{children}</AdminChrome>;
}
