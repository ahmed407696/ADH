'use client';

import { X } from 'lucide-react';
import type { Product } from '@/data/products';

/** Side-by-side specification comparison. */
export function CompareModal({
  products,
  open,
  onClose,
}: {
  products: Product[];
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  const rows: { label: string; render: (p: Product) => React.ReactNode }[] = [
    { label: 'Model', render: (p) => p.modelNumber },
    { label: 'Rating', render: (p) => `${p.powerKva} kVA · ${p.powerKw} kW` },
    { label: 'Voltage', render: (p) => p.voltage },
    { label: 'Frequency', render: (p) => p.frequency },
    { label: 'Phase', render: (p) => p.phase },
    { label: 'Engine', render: (p) => p.engine },
    { label: 'Alternator', render: (p) => p.alternator },
    { label: 'Fuel type', render: (p) => p.fuelType },
    { label: 'Cooling', render: (p) => p.cooling },
    { label: 'Noise level', render: (p) => `${p.noiseDb} dB(A)` },
    { label: 'Dimensions', render: (p) => p.dimensions },
    { label: 'Weight', render: (p) => `${p.weightKg} kg` },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-label="Compare generators">
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-ink-border bg-silver shadow-card">
        <div className="flex items-center justify-between border-b border-ink-border bg-ink-soft px-5 py-4">
          <h2 className="font-display text-lg font-bold text-white">Generator comparison</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-border text-silver"
            aria-label="Close comparison"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-auto p-4 sm:p-6">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="w-28 shrink-0 px-2 py-3 text-left font-semibold text-ink-muted">Specification</th>
                {products.map((p) => (
                  <th key={p.slug} className="min-w-[150px] px-3 py-3 text-left align-top">
                    <p className="font-display font-bold text-ink">{p.modelNumber}</p>
                    <p className="text-xs text-ink-muted">{p.category}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="even:bg-silver-soft/60">
                  <th className="w-28 shrink-0 px-2 py-3 text-left font-semibold text-ink-muted align-top">
                    {row.label}
                  </th>
                  {products.map((p) => (
                    <td key={p.slug} className="px-3 py-3 text-ink align-top">
                      {row.render(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
