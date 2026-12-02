'use client';

import { X, Scale, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Product } from '@/data/products';

export function CompareBar({
  products,
  onRemove,
  onClear,
  onOpen,
}: {
  products: Product[];
  onRemove: (slug: string) => void;
  onClear: () => void;
  onOpen: () => void;
}) {
  if (products.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6">
      <div className="mx-auto flex max-w-4xl items-center gap-4 rounded-2xl border border-ink-border bg-ink-soft/95 p-3 shadow-card backdrop-blur-xl">
        <span className="hidden items-center gap-2 text-sm font-semibold text-silver sm:flex">
          <Scale className="h-4 w-4 text-brand" aria-hidden />
          Compare ({products.length}/3)
        </span>
        <div className="flex flex-1 items-center gap-2 overflow-x-auto">
          {products.map((p) => (
            <span
              key={p.slug}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-ink-card px-3 py-1.5 text-xs font-medium text-silver"
            >
              {p.modelNumber}
              <button
                type="button"
                onClick={() => onRemove(p.slug)}
                className="text-silver/50 transition-colors hover:text-brand"
                aria-label={`Remove ${p.modelNumber} from comparison`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>
        <Button size="sm" onClick={onOpen} disabled={products.length < 2}>
          Compare
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-silver/50 transition-colors hover:text-brand"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
