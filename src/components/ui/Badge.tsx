'use client';

import { cn } from '@/lib/format';

export function Badge({
  children,
  tone = 'brand',
  className,
}: {
  children: React.ReactNode;
  tone?: 'brand' | 'silver' | 'green' | 'amber' | 'ink';
  className?: string;
}) {
  const tones: Record<string, string> = {
    brand: 'bg-brand/10 text-brand border-brand/25',
    silver: 'bg-silver-soft text-ink-muted border-ink-border',
    green: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/25',
    amber: 'bg-amber-500/10 text-amber-600 border-amber-500/25',
    ink: 'bg-ink-soft text-silver border-ink-border',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
