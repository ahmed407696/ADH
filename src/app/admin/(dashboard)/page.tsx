'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Inbox, Loader2, ChevronRight } from 'lucide-react';
import {
  listQuotes,
  updateQuoteStatus,
  ApiError,
  type QuoteRecord,
} from '@/lib/api';
import { Container } from '@/components/ui/Section';
import { formatDate } from '@/lib/format';

const STATUS_TONE: Record<string, 'brand' | 'green' | 'amber' | 'silver' | 'ink'> = {
  new: 'brand',
  in_review: 'amber',
  quoted: 'silver',
  won: 'green',
  lost: 'ink',
  archived: 'silver',
};

const STATUSES = ['new', 'in_review', 'quoted', 'won', 'lost', 'archived'];

export default function AdminDashboard() {
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const load = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError('');
      try {
        const data = await listQuotes({ status: statusFilter, search }, signal);
        setQuotes(data.quotes);
        setTotal(data.total);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Could not load inquiries.');
      } finally {
        setLoading(false);
      }
    },
    [statusFilter, search],
  );

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  async function changeStatus(id: string, status: string) {
    try {
      await updateQuoteStatus(id, status);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not update status.');
    }
  }

  return (
    <Container className="py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">Inquiries</h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            {loading ? 'Loading…' : `${total} inquiry${total === 1 ? '' : 'ies'} on file`}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-ink-border bg-white p-4 shadow-soft sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company, reference…"
            className="w-full rounded-xl border border-ink-border py-2.5 pl-10 pr-3 text-sm text-ink outline-none transition-colors focus:border-brand"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-ink-border bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace('_', ' ')}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700">{error}</div>
      )}

      {/* List */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-ink-border bg-white shadow-soft">
        {loading && quotes.length === 0 ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-ink-muted">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Loading inquiries…
          </div>
        ) : quotes.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-ink-muted">
            <Inbox className="h-8 w-8" aria-hidden />
            <p className="font-semibold text-ink">No inquiries found</p>
            <p className="text-sm">Submissions from the quote and contact forms will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead>
                <tr className="border-b border-ink-border bg-silver-soft text-left text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="px-5 py-3.5">Reference</th>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Product / power</th>
                  <th className="px-5 py-3.5">Received</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {quotes.map((quote) => (
                  <tr key={quote.id} className="border-b border-ink-border/60 last:border-0 hover:bg-silver-soft/60">
                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/quote/?id=${quote.id}`}
                        className="font-mono text-xs font-semibold text-brand hover:text-brand-bright"
                      >
                        {quote.reference}
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink">{quote.full_name}</p>
                      <p className="text-xs text-ink-muted">{quote.email}</p>
                      {quote.company && <p className="text-xs text-ink-muted">{quote.company}</p>}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-ink">{quote.product_model || 'Custom'}</p>
                      <p className="text-xs text-ink-muted">Qty: {quote.quantity}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-muted">{formatDate(quote.created_at)}</td>
                    <td className="px-5 py-4">
                      <select
                        value={quote.status}
                        onChange={(e) => changeStatus(quote.id, e.target.value)}
                        aria-label={`Status for ${quote.reference}`}
                        className="rounded-lg border border-ink-border bg-white px-2.5 py-1.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-brand"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s.replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/quote/?id=${quote.id}`}
                        className="inline-flex items-center gap-0.5 text-xs font-semibold text-ink-muted transition-colors hover:text-brand"
                      >
                        Open <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-6 text-xs text-ink-muted/70">
        Inquiries are stored securely in the Supabase database. Audit actions (status changes) are logged automatically.
      </p>
    </Container>
  );
}
