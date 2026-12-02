'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Hash, Loader2, Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { lookupQuote, ApiError } from '@/lib/api';

export function QuoteConfirmation() {
  const params = useSearchParams();
  const referenceFromUrl = params.get('reference') || '';
  const [reference, setReference] = useState(referenceFromUrl);
  const [lookup, setLookup] = useState<{ status: string; productModel: string | null; createdAt: string } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function doLookup(e: React.FormEvent) {
    e.preventDefault();
    const ref = reference.trim().toUpperCase();
    if (!ref) return;
    setLoading(true);
    setError('');
    try {
      const result = await lookupQuote(ref);
      setLookup(result);
    } catch (err) {
      setLookup(null);
      setError(
        err instanceof ApiError ? err.message : 'We could not find this reference. Please check it and try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
        <CheckCircle2 className="h-9 w-9" aria-hidden />
      </div>

      <h1 className="mt-7 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        Inquiry received
      </h1>
      <p className="mt-4 leading-relaxed text-silver/70">
        Thank you. Your quotation request has been securely received and registered in our system. Keep your reference
        number — you can use it to track or refer to your inquiry at any time.
      </p>

      {referenceFromUrl && (
        <div className="mt-8 rounded-2xl border border-ink-border bg-ink-soft p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-silver/55">Your reference number</p>
          <p className="mt-2 font-display text-3xl font-extrabold tracking-[0.15em] text-brand-bright">
            {referenceFromUrl.toUpperCase()}
          </p>
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-ink-border bg-ink-soft/60 p-6 text-left">
        <h2 className="font-display text-base font-bold text-white">What happens next?</h2>
        <ol className="mt-3 space-y-2.5 text-sm text-silver/70">
          <li className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-[10px] font-bold text-brand">1</span>
            Our team reviews your requirements.
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-[10px] font-bold text-brand">2</span>
            We prepare and send your quotation — usually within one business day.
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-[10px] font-bold text-brand">3</span>
            We may contact you for any additional details needed to finalize the proposal.
          </li>
        </ol>
      </div>

      <div className="mt-8">
        <h2 className="text-sm font-semibold text-white">Track your inquiry</h2>
        <p className="mt-1.5 text-sm text-silver/60">Enter your reference number to check the status of your request.</p>
        <form onSubmit={doLookup} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Hash className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="e.g. ADH-1A2B3C4D"
              aria-label="Inquiry reference number"
              className="w-full rounded-xl border border-ink-border bg-white py-3 pl-10 pr-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Search className="h-4 w-4" aria-hidden />}
            Check status
          </Button>
        </form>

        {error && <p className="mt-3 text-sm font-medium text-red-500">{error}</p>}

        {lookup && (
          <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-left text-sm">
            <p>
              Status: <span className="font-semibold text-emerald-600">{lookup.status}</span>
              {lookup.productModel && <> · Model: <span className="font-medium text-ink">{lookup.productModel}</span></>}
            </p>
            <p className="mt-1 text-ink-muted">Received: {new Date(lookup.createdAt).toLocaleString()}</p>
          </div>
        )}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button href="/products/" variant="outline" className="border-silver/25 text-silver hover:border-brand-bright hover:text-brand-bright">
          Browse generators
        </Button>
        <Link
          href="/contact/"
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
        >
          Contact us <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
