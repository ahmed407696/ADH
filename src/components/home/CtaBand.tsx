'use client';

import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

export function CtaBand() {
  const { cta } = site;

  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-ink-border bg-ink-soft px-8 py-14 sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-brand-radial" aria-hidden />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/20 blur-[100px]" aria-hidden />
            <div className="relative mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                <Zap className="h-3.5 w-3.5" aria-hidden />
                Get in touch
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{cta.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-silver/70">{cta.text}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button href={cta.cta.href} size="lg">
                  {cta.cta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
                <Button href={cta.secondaryCta.href} size="lg" variant="outline" className="border-silver/25 text-silver hover:border-brand-bright hover:text-brand-bright">
                  {cta.secondaryCta.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
