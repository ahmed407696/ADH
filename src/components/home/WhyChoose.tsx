'use client';

import { CheckCircle2 } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

export function WhyChoose() {
  const { whyChoose } = site;

  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Our promise"
              title={whyChoose.title}
              subtitle={whyChoose.subtitle}
              light
            />
            <div className="mt-8 rounded-2xl border border-ink-border bg-ink-soft p-6">
              <p className="text-sm leading-relaxed text-silver/70">
                Power is not just a product — it is the foundation of every operation we support. That is why ADI HASH
                treats engineering quality, transparent specifications, and responsive service as inseparable parts of
                every solution we deliver.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {whyChoose.points.map((point, i) => (
              <Reveal key={point.title} delay={i * 90}>
                <div className="flex gap-4 rounded-2xl border border-ink-border bg-ink-soft p-5 transition-colors hover:border-brand/40">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand">
                    <CheckCircle2 className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{point.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-silver/65">{point.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
