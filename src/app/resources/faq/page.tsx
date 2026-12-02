import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'FAQ — ADI HASH Generators',
  description:
    'Frequently asked questions about ADI HASH generators, power ratings, quotations, maintenance, and support.',
};

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-2xl border border-ink-border bg-ink-soft">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5">
        <span className="font-display text-base font-bold text-white">{q}</span>
        <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-180" aria-hidden />
      </summary>
      <p className="px-6 pb-5 text-sm leading-relaxed text-silver/70">{a}</p>
    </details>
  );
}

export default function FaqPage() {
  const { faqs } = site;

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Answers to the questions we hear most about generators, power ratings, quotations, and ADI HASH service."
          light
        />

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 60}>
              <FaqItem q={faq.q} a={faq.a} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-ink-border bg-ink-soft p-8 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
              <HelpCircle className="h-6 w-6" aria-hidden />
            </span>
            <h2 className="mt-5 font-display text-xl font-bold text-white">Still have questions?</h2>
            <p className="mt-2 text-sm text-silver/65">Our team is happy to help — no question is too small.</p>
            <Link
              href="/contact/"
              className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              Contact us <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
