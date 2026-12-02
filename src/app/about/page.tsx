import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { site } from '@/data/site';
import { CheckCircle2, Target, Eye, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About ADI HASH — Premium Power Generation',
  description:
    'ADI HASH is a premium electric generator brand delivering reliable, professionally engineered power generation solutions for Tunisia, North Africa, and international markets.',
};

export default function AboutPage() {
  const { about } = site;

  return (
    <>
      {/* Page header */}
      <Section className="relative overflow-hidden pt-36 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial" aria-hidden />
        <Container>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">About ADI HASH</span>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {about.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver/70">{about.intro}</p>
          </Reveal>
        </Container>
      </Section>

      {/* Mission / vision */}
      <Section dark={false}>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-ink-border/10 bg-white p-7 shadow-soft">
                <Target className="h-8 w-8 text-brand" aria-hidden />
                <h2 className="mt-4 font-display text-xl font-bold text-ink">{about.mission.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{about.mission.text}</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-ink-border/10 bg-white p-7 shadow-soft">
                <Eye className="h-8 w-8 text-brand" aria-hidden />
                <h2 className="mt-4 font-display text-xl font-bold text-ink">{about.vision.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{about.vision.text}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title="Our Values"
            subtitle="The principles that guide every generator and every service decision we make."
            light
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, i) => (
              <Reveal key={value.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-ink-border bg-ink-soft p-6 transition-colors hover:border-brand/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Heart className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver/65">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Commitment + support philosophy */}
      <Section dark={false}>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-ink-border/10 bg-white p-7 shadow-soft">
                <h2 className="font-display text-xl font-bold text-ink">{about.commitment.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{about.commitment.text}</p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-ink-border/10 bg-white p-7 shadow-soft">
                <h2 className="font-display text-xl font-bold text-ink">{about.supportPhilosophy.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{about.supportPhilosophy.text}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Approach */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title={about.approach.title}
            light
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {about.approach.points.map((point, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="flex items-start gap-3 rounded-2xl border border-ink-border bg-ink-soft p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  <p className="text-sm leading-relaxed text-silver/80">{point}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-3xl border border-ink-border bg-ink-soft p-8 text-center sm:p-12">
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Power your project with ADI HASH</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-silver/65">
                Discover our generator range or request a tailored quotation today.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Button href="/products/">Explore Generators</Button>
                <Button href="/quote/" variant="outline" className="border-silver/25 text-silver hover:border-brand-bright hover:text-brand-bright">
                  Request a Quote
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
