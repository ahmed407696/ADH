import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { Zap } from 'lucide-react';

export default function NotFound() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-xl py-24 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <Zap className="h-8 w-8" aria-hidden />
          </div>
          <h1 className="mt-8 font-display text-5xl font-extrabold tracking-tight text-white">404</h1>
          <p className="mt-4 text-base text-silver/70">
            This page lost power. The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/">Back to home</Button>
            <Button href="/products/" variant="outline" className="border-silver/25 text-silver hover:border-brand-bright hover:text-brand-bright">
              Browse generators
            </Button>
          </div>
          <p className="mt-10 text-sm text-silver/40">
            <Link href="/contact/" className="text-brand hover:text-brand-bright">
              Contact us
            </Link>{' '}
            if you need help finding what you are looking for.
          </p>
        </div>
      </Container>
    </Section>
  );
}
