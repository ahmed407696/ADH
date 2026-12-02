'use client';

import {
  ShieldCheck,
  Zap,
  Cpu,
  Wrench,
  Leaf,
  Globe,
  type LucideIcon,
} from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

const icons: Record<string, LucideIcon> = { ShieldCheck, Zap, Cpu, Wrench, Leaf, Globe };

export function Advantages() {
  return (
    <Section dark={false}>
      <Container>
        <SectionHeading
          eyebrow="Why ADI HASH"
          title="Built Around Reliability & Performance"
          subtitle="Every ADI HASH generator is specified with the engineering quality and support that professional power users expect."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.advantages.map((item, i) => {
            const Icon = icons[item.icon] ?? Zap;
            return (
              <Reveal key={item.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-ink-border/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-card">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
