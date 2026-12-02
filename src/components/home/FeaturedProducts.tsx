'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/products/ProductCard';
import { getFeaturedProducts } from '@/data/products';

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <Section>
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end md:mb-14">
          <SectionHeading
            align="left"
            eyebrow="Featured models"
            title="Engineered Generator Solutions"
            subtitle="A selection of ADI HASH generator models, built for dependable performance across demanding applications."
            light
          />
          <Reveal>
            <Button href="/products/" variant="outline" className="border-silver/25 text-silver hover:border-brand-bright hover:text-brand-bright">
              Full catalogue
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <Reveal key={product.slug} delay={i * 90}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs text-silver/40">
            All products shown are <span className="font-semibold text-silver/60">demonstration data</span> — replace with your real catalogue before launch.
          </p>
        </div>
      </Container>
    </Section>
  );
}
