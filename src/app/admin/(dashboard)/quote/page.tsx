import { Suspense } from 'react';
import AdminQuoteDetail from '@/components/admin/AdminQuoteDetail';

export const dynamic = 'force-static';

export default function AdminQuotePage() {
  return (
    <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center text-ink-muted">Loading…</div>}>
      <AdminQuoteDetail />
    </Suspense>
  );
}
