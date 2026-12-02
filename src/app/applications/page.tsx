import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { applications } from '@/data/applications';
import { Building2, HardHat, Sprout, HeartPulse, ShoppingBag, Antenna, Route, Home } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Applications — ADI HASH',
  description:
    'ADI HASH generator solutions for every application: industrial, construction, agriculture, healthcare, commercial, telecommunications, infrastructure, and residential backup power.',
};

const icons = [Building2, HardHat, Sprout, HeartPulse, ShoppingBag, Antenna, Route, Home];

export default function ApplicationsPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Applications"
          title="Power Solutions For Every Application"
          subtitle="From heavy industry to home backup, ADI HASH generators are specified to meet the real demands of each application — with dependable power and professional support."
          light
        />

        <div className="grid gap-6 md:grid-cols-2">
          {applications.map((app, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={app.slug} delay={(i % 2) * 90}>
                <Link
                  href={`/applications/${app.slug}/`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-border bg-ink-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-card sm:flex-row"
                >
                  <div className="relative h-44 shrink-0 overflow-hidden sm:h-auto sm:w-56">
                    <img
                      src={app.image}
                      alt={app.title}
                      width={450}
                      height={300}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">{app.title}</h3>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-silver/65">{app.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors group-hover:text-brand-bright">
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
