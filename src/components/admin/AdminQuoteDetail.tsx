'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Download, FileText, Loader2, AlertTriangle, Trash2 } from 'lucide-react';
import { getQuote, updateQuoteStatus, ApiError } from '@/lib/api';
import { supabase } from '@/lib/supabase/client';
import { Container } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/format';

const STATUSES = ['new', 'in_review', 'quoted', 'won', 'lost', 'archived'];

interface Detail {
  id: string;
  reference: string;
  status: string;
  created_at: string;
  product_model: string | null;
  quantity: number;
  full_name: string;
  company: string | null;
  email: string;
  phone: string;
  country: string | null;
  application: string | null;
  installation_location: string | null;
  technical_requirements: string | null;
  message: string | null;
  attachments: { name: string; key: string; size: number; contentType: string }[];
}

export default function AdminQuoteDetail() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get('id') || '';

  const [quote, setQuote] = useState<Detail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getQuote(id);
        if (cancelled) return;
        setQuote(data as unknown as Detail);
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 404) setNotFound(true);
        else setError(err instanceof ApiError ? err.message : 'Could not load the inquiry.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function changeStatus(status: string) {
    if (!quote) return;
    setError('');
    try {
      await updateQuoteStatus(quote.id, status);
      setQuote({ ...quote, status });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not update status.');
    }
  }

  async function downloadAttachment(att: { key: string; name: string }) {
    if (!quote) return;
    const { data, error } = await supabase.storage.from('quote-attachments').createSignedUrl(att.key, 3600);
    if (error || !data?.signedUrl) {
      setError('The attachment could not be opened.');
      return;
    }
    window.open(data.signedUrl, '_blank', 'noopener');
  }

  function exportCsv() {
    if (!quote) return;
    const row = [
      quote.reference,
      quote.status,
      quote.full_name,
      quote.company || '',
      quote.email,
      quote.phone,
      quote.country || '',
      quote.product_model || '',
      String(quote.quantity),
      quote.application || '',
      quote.installation_location || '',
      quote.technical_requirements || '',
      quote.message || '',
      quote.created_at,
    ];
    const blob = new Blob([row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')], {
      type: 'text/csv',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${quote.reference}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <Container className="flex min-h-[60vh] items-center justify-center gap-2 py-20 text-ink-muted">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Loading inquiry…
      </Container>
    );
  }

  if (notFound || !quote) {
    return (
      <Container className="py-24 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-amber-500" aria-hidden />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Inquiry not found</h1>
        <Button href="/admin/" variant="outline" className="mt-6">
          Back to dashboard
        </Button>
      </Container>
    );
  }

  const rows: [string, React.ReactNode][] = [
    ['Reference', <span className="font-mono">{quote.reference}</span>],
    ['Status', <Badge tone={quote.status === 'won' ? 'green' : quote.status === 'lost' ? 'ink' : quote.status === 'in_review' ? 'amber' : 'brand'}>{quote.status}</Badge>],
    ['Received', formatDate(quote.created_at)],
    ['Product', quote.product_model || '—'],
    ['Quantity', String(quote.quantity)],
    ['Application', quote.application || '—'],
    ['Location', quote.installation_location || '—'],
    ['Name', quote.full_name],
    ['Company', quote.company || '—'],
    ['Email', quote.email],
    ['Phone', quote.phone],
    ['Country', quote.country || '—'],
    ['Technical requirements', quote.technical_requirements || '—'],
    ['Message', quote.message || '—'],
  ];

  return (
    <Container className="py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/"
            className="inline-flex items-center gap-1 text-sm font-semibold text-ink-muted transition-colors hover:text-brand"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to inquiries
          </Link>
          <h1 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
            Inquiry <span className="font-mono text-brand">{quote.reference}</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={exportCsv} variant="secondary" size="sm">
            <Download className="h-4 w-4" aria-hidden /> Export CSV
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700">{error}</div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="rounded-2xl border border-ink-border bg-white p-6 shadow-soft">
          <dl className="divide-y divide-ink-border/60">
            {rows.map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-6 py-3.5">
                <dt className="w-48 shrink-0 text-sm font-semibold text-ink-muted">{label}</dt>
                <dd className="text-sm font-medium text-ink text-right break-words">{value}</dd>
              </div>
            ))}
          </dl>

          {quote.attachments?.length > 0 && (
            <div className="mt-6 border-t border-ink-border pt-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-muted">Attachments</h2>
              <ul className="mt-3 space-y-2">
                {quote.attachments.map((att) => (
                  <li key={att.key} className="flex items-center gap-3 rounded-xl border border-ink-border bg-silver-soft/60 px-3 py-2.5">
                    <FileText className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
                    <span className="min-w-0 flex-1 truncate text-sm text-ink">{att.name}</span>
                    <span className="shrink-0 text-xs text-ink-muted">{(att.size / 1024 / 1024).toFixed(1)} MB</span>
                    <button
                      type="button"
                      onClick={() => downloadAttachment(att)}
                      className="shrink-0 text-xs font-semibold text-brand hover:text-brand-bright"
                    >
                      Open
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-ink-muted">
                Attachments are stored in private storage and are accessible only via signed, time-limited links.
              </p>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-ink-border bg-white p-6 shadow-soft">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-muted">Update status</h2>
            <div className="mt-3 space-y-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => changeStatus(s)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    quote.status === s
                      ? 'border-brand bg-brand/10 text-brand'
                      : 'border-ink-border text-ink-muted hover:border-brand/50 hover:text-ink'
                  }`}
                >
                  {s.replace('_', ' ')}
                  {quote.status === s && <span className="text-xs">✓ active</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-ink-border bg-white p-6 shadow-soft">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink-muted">Quick actions</h2>
            <div className="mt-3 space-y-2">
              <a
                href={`mailto:${quote.email}?subject=Inquiry ${quote.reference}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-white"
              >
                Reply by email
              </a>
              <button
                type="button"
                onClick={() => {
                  supabase.storage.from('quote-attachments').remove(quote.attachments.map((a) => a.key));
                  router.refresh();
                }}
                disabled={!quote.attachments?.length}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-ink-border px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-red-500 hover:text-red-600 disabled:opacity-40"
              >
                <Trash2 className="h-4 w-4" aria-hidden />
                Remove attachments
              </button>
            </div>
          </div>
        </aside>
      </div>
    </Container>
  );
}
