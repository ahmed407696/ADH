import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { Container, Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { resourceArticles, getArticle, resourceCategories } from '@/data/resources';

export function generateStaticParams() {
  return resourceArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: 'Article not found' };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const category = resourceCategories.find((c) => c.slug === article.category);
  const related = resourceArticles.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 3);
  const fallbackRelated = resourceArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const relatedFinal = related.length > 0 ? related : fallbackRelated;

  return (
    <>
      <Section>
        <Container>
          <nav aria-label="Breadcrumb" className="pt-24">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-silver/55">
              <li>
                <Link href="/" className="transition-colors hover:text-brand">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/resources/" className="transition-colors hover:text-brand">Resources</Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-silver/85">{article.title}</li>
            </ol>
          </nav>

          <article className="mx-auto max-w-3xl py-10">
            <div className="flex flex-wrap items-center gap-2">
              {category && <Badge tone="brand">{category.label}</Badge>}
              <Badge tone="ink">
                <Clock className="h-3 w-3" aria-hidden />
                {article.readMinutes} min read
              </Badge>
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-silver/75">{article.excerpt}</p>

            <div className="mt-8 space-y-6">
              {article.body.map((paragraph, i) => (
                <p key={i} className="leading-relaxed text-silver/85">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-brand/30 bg-brand/10 p-6 text-center">
              <h2 className="font-display text-lg font-bold text-white">Ready to find the right generator?</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-silver/70">
                Share your requirements and get a tailored quotation from the ADI HASH team.
              </p>
              <Button href="/quote/" className="mt-5">
                Request a Quote
              </Button>
            </div>

            <div className="mt-10">
              <Link
                href="/resources/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-bright"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back to all resources
              </Link>
            </div>
          </article>
        </Container>
      </Section>

      <Section dark={false}>
        <Container>
          <h2 className="mb-8 font-display text-2xl font-bold text-ink">Related articles</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedFinal.map((a) => (
              <Link
                key={a.slug}
                href={`/resources/${a.slug}/`}
                className="group flex h-full flex-col rounded-2xl border border-ink-border/10 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-brand/40"
              >
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                  {resourceCategories.find((c) => c.slug === a.category)?.label ?? a.category}
                </span>
                <h3 className="mt-4 font-display text-base font-bold leading-snug text-ink">{a.title}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-muted">{a.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
