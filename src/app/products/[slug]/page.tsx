import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, FileText, Zap, ArrowRight, Check } from 'lucide-react';
import { Container, Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { getProduct, getAvailableProducts } from '@/data/products';

export function generateStaticParams() {
  return getAvailableProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Generator not found' };
  return {
    title: `${product.name} — ${product.modelNumber}`,
    description: `${product.powerKva} kVA / ${product.powerKw} kW ${product.category} generator. Full technical specifications: voltage, frequency, phase, engine, alternator, fuel, cooling, noise and dimensions.`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getAvailableProducts()
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  const specs: [string, React.ReactNode][] = [
    ['Model number', product.modelNumber],
    ['Rating', `${product.powerKva} kVA / ${product.powerKw} kW`],
    ['Voltage', product.voltage],
    ['Frequency', product.frequency],
    ['Phase', product.phase],
    ['Engine', product.engine],
    ['Alternator', product.alternator],
    ['Fuel type', product.fuelType],
    ['Cooling system', product.cooling],
    ['Noise level', `${product.noiseDb} dB(A)`],
    ['Dimensions (L × W × H)', product.dimensions],
    ['Weight', `${product.weightKg} kg`],
  ];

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
                <Link href="/products/" className="transition-colors hover:text-brand">Products</Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-silver/85">{product.modelNumber}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            {/* Gallery */}
            <div>
              <div className="overflow-hidden rounded-3xl border border-ink-border">
                <img
                  src={product.image}
                  alt={`${product.name} (${product.modelNumber})`}
                  width={900}
                  height={650}
                  className="h-auto w-full object-cover"
                />
              </div>
              {product.gallery.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {product.gallery.slice(1).map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt={`${product.name} — additional view`}
                      width={300}
                      height={220}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-xl border border-ink-border object-cover"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="brand">{product.category}</Badge>
                <Badge tone="ink">{product.fuelType}</Badge>
                {product.isFeatured && <Badge tone="amber">Featured</Badge>}
              </div>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm font-medium uppercase tracking-wider text-silver/50">{product.modelNumber}</p>

              <div className="mt-5 flex items-end gap-6 rounded-2xl border border-ink-border bg-ink-soft p-6">
                <div>
                  <p className="font-display text-4xl font-extrabold text-brand-bright">{product.powerKva}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-silver/55">kVA</p>
                </div>
                <div className="pb-1">
                  <p className="font-display text-2xl font-bold text-white">{product.powerKw} kW</p>
                  <p className="mt-1 text-xs text-silver/55">{product.voltage} · {product.frequency} · {product.phase}</p>
                </div>
              </div>

              <p className="mt-6 leading-relaxed text-silver/75">{product.description}</p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-silver/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/quote/" size="lg">
                  <Zap className="h-4 w-4" aria-hidden />
                  Request a Quote
                </Button>
                {product.datasheet && (
                  <Button href={product.datasheet} variant="secondary" size="lg">
                    <FileText className="h-4 w-4" aria-hidden />
                    Download datasheet
                  </Button>
                )}
                <Link
                  href="/products/"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ink-border px-5 py-4 text-sm font-semibold text-silver transition-colors hover:border-brand hover:text-brand"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                  Back to catalogue
                </Link>
              </div>

              <p className="mt-4 text-xs text-silver/45">
                ⚠️ Sample demonstration data — specifications must be replaced with real product data before launch.
              </p>
            </div>
          </div>

          {/* Datasheet table */}
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold text-white">Technical specifications</h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-ink-border">
              <table className="w-full text-sm">
                <tbody>
                  {specs.map(([label, value]) => (
                    <tr key={label} className="border-b border-ink-border/60 last:border-0">
                      <th className="w-56 bg-ink-soft px-5 py-3.5 text-left font-semibold text-silver/70 align-top">{label}</th>
                      <td className="bg-ink-soft/40 px-5 py-3.5 font-medium text-silver">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-16">
              <div className="flex items-end justify-between">
                <h2 className="font-display text-2xl font-bold text-white">Related generators</h2>
                <Link href="/products/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-bright">
                  View all <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}/`}
                    className="group overflow-hidden rounded-2xl border border-ink-border bg-ink-soft transition-all hover:-translate-y-1 hover:border-brand/50 hover:shadow-card"
                  >
                    <img src={p.image} alt={p.name} width={600} height={340} loading="lazy" className="h-44 w-full object-cover" />
                    <div className="p-5">
                      <h3 className="font-display text-base font-bold text-white">{p.modelNumber}</h3>
                      <p className="mt-1.5 line-clamp-2 text-sm text-silver/60">{p.description}</p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                        View details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
