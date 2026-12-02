'use client';

import Link from 'next/link';
import { ArrowRight, Building2, HardHat, Sprout, HeartPulse, ShoppingBag, Antenna, Route, Home } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { applications } from '@/data/applications';

const icons = [Building2, HardHat, Sprout, HeartPulse, ShoppingBag, Antenna, Route, Home];

export function Industries() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Industries served"
          title="Power For Every Industry"
          subtitle="ADI HASH generator solutions support the power demands of the industries that keep the world running."
          light
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {applications.map((app, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={app.slug} delay={(i % 4) * 80}>
                <Link
                  href={`/applications/${app.slug}/`}
                  className="group flex h-full flex-col rounded-2xl border border-ink-border bg-ink-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <ArrowRight className="h-4 w-4 text-silver/30 transition-all group-hover:translate-x-1 group-hover:text-brand" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold text-white">{app.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-silver/60">{app.shortDescription}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-10 text-center">
            <Link
              href="/applications/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-bright"
            >
              Explore all applications
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
