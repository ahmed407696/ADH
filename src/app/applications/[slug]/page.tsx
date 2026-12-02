import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Zap } from 'lucide-react';
import { Container, Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/ui/Reveal';
import { applications, getApplication } from '@/data/applications';

export function generateStaticParams() {
  return applications.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const app = getApplication(slug);
  if (!app) return { title: 'Application not found' };
  return {
    title: `${app.title} Generators — ADI HASH`,
    description: `${app.title} power solutions from ADI HASH. Reliable generator systems engineered for ${app.title.toLowerCase()} applications.`,
  };
}

export default async function ApplicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = getApplication(slug);
  if (!app) notFound();

  const others = applications.filter((a) => a.slug !== app.slug).slice(0, 4);

  return (
    <>
      <Section className="relative overflow-hidden pt-28 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-brand-radial" aria-hidden />
        <Container>
          <nav aria-label="Breadcrumb" className="pt-2">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-silver/55">
              <li>
                <Link href="/" className="transition-colors hover:text-brand">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/applications/" className="transition-colors hover:text-brand">Applications</Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-silver/85">{app.title}</li>
            </ol>
          </nav>

          <Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Badge tone="brand">{app.title}</Badge>
              <Badge tone="ink">ADI HASH Power Solutions</Badge>
            </div>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {app.title} generators
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver/70">{app.shortDescription}</p>
          </Reveal>
        </Container>
      </Section>

      <Section dark={false}>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <Reveal>
              <div className="space-y-6">
                <p className="text-base leading-relaxed text-ink-muted">{app.description}</p>

                <div className="rounded-2xl border border-ink-border/10 bg-white p-6 shadow-soft">
                  <h2 className="font-display text-lg font-bold text-ink">What this application needs</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {app.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-ink-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <img
                    src={app.image}
                    alt={`${app.title} power generation with ADI HASH generators`}
                    width={1000}
                    height={560}
                    loading="lazy"
                    className="w-full overflow-hidden rounded-2xl border border-ink-border/10"
                  />
                </div>
              </div>
            </Reveal>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-ink-border bg-ink-soft p-6">
                <h3 className="font-display text-base font-bold text-white">Looking for a quote?</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver/65">
                  Tell us your power requirements for this application and we will prepare a tailored quotation.
                </p>
                <Button href="/quote/" className="mt-5 w-full">
                  <Zap className="h-4 w-4" aria-hidden />
                  Request a Quote
                </Button>
                <Link
                  href="/products/"
                  className="mt-3 flex items-center justify-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-bright"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden />
                  Browse the catalogue
                </Link>
              </div>
              <Link
                href="/applications/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-brand"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                All applications
              </Link>
            </aside>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="mb-8 font-display text-2xl font-bold text-white">Other applications</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/applications/${o.slug}/`}
                className="group rounded-2xl border border-ink-border bg-ink-soft p-5 transition-all hover:-translate-y-1 hover:border-brand/50"
              >
                <h3 className="font-display text-base font-bold text-white">{o.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-silver/60">{o.shortDescription}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                  Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
