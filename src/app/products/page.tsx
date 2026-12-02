import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { AlertCircle } from 'lucide-react';
import { ProductsExplorer } from '@/components/products/ProductsExplorer';

export const metadata: Metadata = {
  title: 'Generator Catalogue — ADI HASH',
  description:
    'Browse the ADI HASH generator catalogue: diesel, gas, industrial and residential power solutions with full specifications. Compare models and request a quote.',
};

export default function ProductsPage() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Product catalogue"
            title="ADI HASH Generator Range"
            subtitle="Explore our generator models, compare specifications, and request a tailored quotation for your application."
            light
          />
          <div className="mx-auto mb-6 flex max-w-2xl items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              The products in this catalogue are <strong>demonstration data</strong> used to showcase the catalogue
              structure and specifications. Replace them with your real ADI HASH products in{' '}
              <code className="rounded bg-ink-card px-1.5 py-0.5 text-xs">src/data/products.ts</code>.
            </span>
          </div>
        </Reveal>

        <Suspense fallback={<div className="py-20 text-center text-silver/60">Loading catalogue…</div>}>
          <ProductsExplorer />
        </Suspense>
      </Container>
    </Section>
  );
}
