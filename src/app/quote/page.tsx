import type { Metadata } from 'next';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { QuoteForm } from '@/components/quote/QuoteForm';
import { CheckCircle2, ShieldCheck, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Request a Quote — ADI HASH',
  description:
    'Request a tailored generator quotation from ADI HASH. Specify your power requirements, electrical specifications, and application — receive a professional quote with a unique inquiry reference.',
};

export default function QuotePage() {
  return (
    <Section>
      <Container>
        <div className="grid gap-12 py-24 lg:grid-cols-[1fr_320px] lg:py-28">
          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Request a quote"
                title="Get a Tailored Generator Quotation"
                subtitle="Share your power requirements and technical specifications. Our team will prepare a professional, obligation-free quotation — and every inquiry receives a unique reference number for tracking."
                light
              />
            </Reveal>
            <Reveal delay={100}>
              <QuoteForm />
            </Reveal>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-ink-border bg-ink-soft p-5">
              <h3 className="font-display text-base font-bold text-white">What happens next?</h3>
              <ol className="mt-3 space-y-3 text-sm text-silver/70">
                <li className="flex gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">1</span>
                  You submit your requirements — they are validated securely and stored.
                </li>
                <li className="flex gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">2</span>
                  You receive a unique reference number and confirmation.
                </li>
                <li className="flex gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">3</span>
                  Our team reviews your inquiry and prepares a quotation.
                </li>
                <li className="flex gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand">4</span>
                  We contact you with the quotation — usually within one business day.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-ink-border bg-ink-soft p-5">
              <h3 className="font-display text-base font-bold text-white">Secure & confidential</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-silver/70">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  Your details are validated, encrypted in transit, and never shared.
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  Typical response: one business day.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  No obligation — request a quote at any time.
                </li>
              </ul>
            </div>

            <p className="px-2 text-xs leading-relaxed text-silver/45">
              Prefer to talk directly? Use the contact details in the footer — phone, email, or WhatsApp.
            </p>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
