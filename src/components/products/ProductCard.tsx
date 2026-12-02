'use client';

import Link from 'next/link';
import { ArrowRight, GitCompare, ArrowUpRight } from 'lucide-react';
import type { Product } from '@/data/products';
import { Badge } from '@/components/ui/Badge';

export function ProductCard({
  product,
  onToggleCompare,
  compareMode = false,
  compareActive = false,
}: {
  product: Product;
  onToggleCompare?: (slug: string) => void;
  compareMode?: boolean;
  compareActive?: boolean;
}) {
  const compareLabel = compareActive ? 'Remove from compare' : 'Add to compare';

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-ink-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card ${
        compareActive ? 'border-brand' : 'border-ink-border hover:border-brand/50'
      }`}
    >
      <Link href={`/products/${product.slug}/`} className="relative block">
        <div className="relative h-52 overflow-hidden bg-ink">
          <img
            src={product.image}
            alt={`${product.name} (${product.modelNumber})`}
            width={640}
            height={400}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge tone="brand">{product.category}</Badge>
          </div>
          <div className="absolute bottom-3 left-3">
            <Badge tone="ink">{product.powerKva} kVA · {product.powerKw} kW</Badge>
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-white">{product.name}</h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-silver/50">{product.modelNumber}</p>

        <dl className="mt-4 grid grid-cols-2 gap-y-2 text-xs text-silver/70">
          <div>
            <dt className="text-silver/45">Voltage</dt>
            <dd className="font-medium text-silver/85">{product.voltage}</dd>
          </div>
          <div>
            <dt className="text-silver/45">Frequency</dt>
            <dd className="font-medium text-silver/85">{product.frequency}</dd>
          </div>
          <div>
            <dt className="text-silver/45">Phase</dt>
            <dd className="font-medium text-silver/85">{product.phase}</dd>
          </div>
          <div>
            <dt className="text-silver/45">Fuel</dt>
            <dd className="font-medium text-silver/85">{product.fuelType}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center gap-2 pt-1">
          <Link
            href={`/products/${product.slug}/`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            View details
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(product.slug)}
              aria-label={compareLabel}
              aria-pressed={compareActive}
              className={`inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border transition-colors ${
                compareActive
                  ? 'border-brand bg-brand/15 text-brand'
                  : 'border-ink-border text-silver/70 hover:border-brand hover:text-brand'
              }`}
            >
              <GitCompare className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-silver/45">
          <span>Sample data — replace with real products</span>
          {product.datasheet && (
            <a href={product.datasheet} className="inline-flex items-center gap-0.5 text-brand hover:text-brand-bright" download>
              Datasheet <ArrowUpRight className="h-3 w-3" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
