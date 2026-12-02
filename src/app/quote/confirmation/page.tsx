import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Container, Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { QuoteConfirmation } from '@/components/quote/QuoteConfirmation';

export const metadata: Metadata = {
  title: 'Quote Confirmation — ADI HASH',
  robots: { index: false, follow: false },
};

export default function QuoteConfirmationPage() {
  return (
    <Section>
      <Container>
        <Suspense fallback={<div className="py-24 text-center text-silver/60">Loading…</div>}>
          <QuoteConfirmation />
        </Suspense>
      </Container>
    </Section>
  );
}
