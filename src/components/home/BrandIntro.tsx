'use client';

import { Reveal } from '@/components/ui/Reveal';
import { Container, Section } from '@/components/ui/Section';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';

export function BrandIntro() {
  const { intro } = site;

  return (
    <Section dark={false}>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">The ADI HASH brand</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{intro.title}</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              {intro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-7">
              <Button href="/about/" variant="secondary">
                Learn more about ADI HASH
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand/15 via-transparent to-brand-bright/10 blur-xl" aria-hidden />
              <img
                src="/images/about/about-intro.jpg"
                alt="ADI HASH power generation equipment and engineering"
                width={900}
                height={650}
                loading="lazy"
                className="relative overflow-hidden rounded-3xl border border-ink-border/10"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
