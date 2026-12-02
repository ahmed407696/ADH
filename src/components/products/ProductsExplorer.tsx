'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, X, SlidersHorizontal, ArrowDownWideNarrow } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { CompareBar } from '@/components/products/CompareBar';
import { CompareModal } from '@/components/products/CompareModal';
import { getAvailableProducts, type Product } from '@/data/products';

const CATEGORY_LABELS: Record<string, string> = {
  all: 'All',
  residential: 'Residential',
  commercial: 'Commercial',
  industrial: 'Industrial',
  gas: 'Gas',
  diesel: 'Diesel',
};

const POWER_RANGES = [
  { id: 'all', label: 'All ranges', test: () => true },
  { id: 'up-to-50', label: 'Up to 50 kVA', test: (p: Product) => p.powerKva <= 50 },
  { id: '50-250', label: '50–250 kVA', test: (p: Product) => p.powerKva > 50 && p.powerKva <= 250 },
  { id: '250-plus', label: '250+ kVA', test: (p: Product) => p.powerKva > 250 },
];

export function ProductsExplorer() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>(searchParams.get('category') || 'all');
  const [powerRange, setPowerRange] = useState('all');
  const [sort, setSort] = useState<'power-desc' | 'power-asc' | 'name'>('power-desc');
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  // Keep the URL in sync with the category filter (deep-linkable).
  function changeCategory(next: string) {
    setCategory(next);
    const url = next === 'all' ? '/products/' : `/products/?category=${next}`;
    window.history.replaceState({}, '', url);
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = getAvailableProducts().filter((p) => {
      if (category !== 'all') {
        const matches = category === 'diesel' ? p.fuelType === 'Diesel' : p.category === category;
        if (!matches) return false;
      }
      if (!POWER_RANGES.find((r) => r.id === powerRange)!.test(p)) return false;
      if (q && !`${p.name} ${p.modelNumber} ${p.description} ${p.category}`.toLowerCase().includes(q)) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sort === 'power-desc') return b.powerKva - a.powerKva;
      if (sort === 'power-asc') return a.powerKva - b.powerKva;
      return a.modelNumber.localeCompare(b.modelNumber);
    });
    return list;
  }, [search, category, powerRange, sort]);

  const compareProducts = useMemo(
    () => compareSlugs.map((slug) => getAvailableProducts().find((p) => p.slug === slug)!).filter(Boolean),
    [compareSlugs],
  );

  function toggleCompare(slug: string) {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [prev[1], prev[2], slug];
      return [...prev, slug];
    });
  }

  return (
    <div className="pb-24">
      {/* Toolbar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-ink-border bg-ink-soft p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search generators…"
            aria-label="Search generators"
            className="w-full rounded-xl border border-ink-border bg-white py-2.5 pl-10 pr-3 text-sm text-ink outline-none transition-colors focus:border-brand"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
          <select
            value={powerRange}
            onChange={(e) => setPowerRange(e.target.value)}
            aria-label="Filter by power range"
            className="shrink-0 rounded-xl border border-ink-border bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand"
          >
            {POWER_RANGES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <ArrowDownWideNarrow className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            aria-label="Sort products"
            className="shrink-0 rounded-xl border border-ink-border bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand"
          >
            <option value="power-desc">Power: High → Low</option>
            <option value="power-asc">Power: Low → High</option>
            <option value="name">Model: A → Z</option>
          </select>
        </div>
      </div>

      {/* Category chips */}
      <div className="mb-8 flex flex-wrap gap-2">
        {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => changeCategory(key)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              category === key
                ? 'border-brand bg-brand-gradient text-white'
                : 'border-ink-border bg-ink-soft text-silver/70 hover:border-brand/50 hover:text-silver'
            }`}
            aria-pressed={category === key}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-border bg-ink-soft/50 py-20 text-center">
          <p className="font-display text-lg font-bold text-white">No generators match your filters</p>
          <p className="mt-2 text-sm text-silver/60">Try a different search term or clear the filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('all');
              setPowerRange('all');
            }}
            className="mt-5 rounded-xl bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <p className="mb-5 text-sm text-silver/55">
            Showing <span className="font-semibold text-silver">{filtered.length}</span> generator
            {filtered.length === 1 ? '' : 's'}
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onToggleCompare={toggleCompare}
                compareMode
                compareActive={compareSlugs.includes(product.slug)}
              />
            ))}
          </div>
        </>
      )}

      <CompareBar
        products={compareProducts}
        onRemove={toggleCompare}
        onClear={() => setCompareSlugs([])}
        onOpen={() => setCompareOpen(true)}
      />
      <CompareModal products={compareProducts} open={compareOpen} onClose={() => setCompareOpen(false)} />
    </div>
  );
}
