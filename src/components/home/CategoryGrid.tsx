'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

export function CategoryGrid() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Power solutions"
          title="Generators For Every Requirement"
          subtitle="From compact backup power to high-capacity industrial systems, ADI HASH covers the full spectrum of power generation needs."
          light
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {site.categories.map((category, i) => (
            <Reveal key={category.slug} delay={i * 90}>
              <Link
                href={`/products/?category=${category.slug}`}
                className="group block overflow-hidden rounded-2xl border border-ink-border bg-ink-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-card"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    width={600}
                    height={400}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" aria-hidden />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-silver/60">{category.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors group-hover:text-brand-bright">
                    Explore
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
