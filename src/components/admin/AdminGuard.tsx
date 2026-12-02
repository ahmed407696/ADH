'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

/**
 * Client-side admin guard.
 * Security boundary: every admin API call is independently verified
 * server-side (JWT + is_admin claim) — this guard only improves UX.
 */
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<'checking' | 'allowed' | 'denied'>('checking');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (cancelled) return;
        // Fail closed: any auth error (network, invalid config) must deny access,
        // never hang or allow the page to render.
        if (error || !data.session || data.session.user?.user_metadata?.is_admin !== true) {
          if (data.session) await supabase.auth.signOut();
          router.replace(`/admin/login/?next=${encodeURIComponent(window.location.pathname)}`);
        } else {
          setState('allowed');
        }
      } catch {
        if (!cancelled) {
          router.replace(`/admin/login/?next=${encodeURIComponent(window.location.pathname)}`);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (state === 'checking') {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-ink text-silver/60">
        <Loader2 className="h-6 w-6 animate-spin text-brand" aria-hidden />
      </div>
    );
  }
  if (state === 'denied') return null;
  return <>{children}</>;
}
