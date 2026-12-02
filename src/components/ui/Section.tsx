'use client';

import { cn } from '@/lib/format';

/** Consistent section wrapper with optional dark canvas. */
export function Section({
  children,
  dark = true,
  className,
  id,
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        dark ? 'bg-ink text-silver' : 'bg-silver text-ink',
        'scroll-mt-24',
        className,
      )}
    >
      {children}
    </section>
  );
}

/** Inner content container with consistent max width + padding. */
export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>;
}

/** Section heading with eyebrow + title. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', 'mb-12 md:mb-16')}>
      {eyebrow && (
        <span className={cn('mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em]', light ? 'text-brand-bright' : 'text-brand')}>
          {eyebrow}
        </span>
      )}
      <h2 className={cn('font-display text-3xl font-bold tracking-tight sm:text-4xl', !light && 'text-ink')}>{title}</h2>
      {subtitle && (
        <p className={cn('mt-4 text-base leading-relaxed', light ? 'text-silver/70' : 'text-ink-muted')}>{subtitle}</p>
      )}
    </div>
  );
}
