import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { resourceArticles, resourceCategories } from '@/data/resources';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Resources — Generator Guides & Technical Articles',
  description:
    'ADI HASH resources: generator selection guides, maintenance guides, technical articles, and FAQs to help you choose and maintain your power solution.',
};

export default function ResourcesPage() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Resources"
          title="Guides, Insights & Knowledge"
          subtitle="Practical knowledge to help you select, install, and maintain generators with confidence — from power ratings to maintenance routines."
          light
        />

        {/* Category cards */}
        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {resourceCategories.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 80}>
              <div className="h-full rounded-2xl border border-ink-border bg-ink-soft p-6">
                <h3 className="font-display text-lg font-bold text-white">{cat.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver/65">{cat.description}</p>
                <Link
                  href={`/resources/?category=${cat.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-bright"
                >
                  Browse <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Articles */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resourceArticles.map((article, i) => (
            <Reveal key={article.slug} delay={(i % 3) * 80}>
              <Link
                href={`/resources/${article.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-border bg-ink-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                    {resourceCategories.find((c) => c.slug === article.category)?.label ?? article.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-silver/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">{article.title}</h3>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-silver/65">{article.excerpt}</p>
                <p className="mt-5 text-xs text-silver/45">{article.readMinutes} min read</p>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* FAQ teaser */}
        <Reveal>
          <div className="mt-14 rounded-3xl border border-ink-border bg-ink-soft p-8 text-center sm:p-12">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Have questions?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-silver/65">
              Find answers to common generator questions in our FAQ, or contact the ADI HASH team directly.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                href="/resources/faq/"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                Browse FAQs <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-1.5 rounded-xl border border-silver/25 px-6 py-3.5 text-sm font-semibold text-silver transition-colors hover:border-brand-bright hover:text-brand-bright"
              >
                Contact us
              </Link>
            </div>
          </div>
        </Reveal>

        <p className="mt-8 text-center text-xs text-silver/40">{site.seo.description.slice(0, 120)}…</p>
      </Container>
    </Section>
  );
}
