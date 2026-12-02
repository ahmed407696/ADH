'use client';

import { cn } from '@/lib/format';

/**
 * ADI HASH logo.
 * Mark: hexagon power badge with an electric-blue lightning bolt.
 * The wordmark renders as text so it responds to theme colors.
 */
export function Logo({
  variant = 'dark',
  hideWordmark = false,
  className,
  showTagline = false,
}: {
  variant?: 'dark' | 'light';
  hideWordmark?: boolean;
  className?: string;
  showTagline?: boolean;
}) {
  // dark = on light background (charcoal text); light = on dark background (white text)
  const wordColor = variant === 'dark' ? 'text-ink' : 'text-white';

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="ADI HASH mark"
        className={cn(variant === 'light' ? '[&_.mark-ring]:stroke-white' : '[&_.mark-ring]:stroke-ink')}
      >
        <polygon
          className="mark-ring"
          points="116,64 90,102.8 38,102.8 12,64 38,25.2 90,25.2"
          fill="none"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="adihash-bolt" x1="36" y1="26" x2="92" y2="98" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2E7BFF" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <path d="M64 26 L36 60 L54 60 L62 98 L74 60 L92 60 Z" fill="url(#adihash-bolt)" />
      </svg>
      {!hideWordmark && (
        <span className="flex flex-col leading-none">
          <span className={cn('font-display text-[1.25rem] font-extrabold tracking-tight', wordColor)}>
            ADI<span className="text-brand"> HASH</span>
          </span>
          {showTagline && (
            <span className={cn('mt-0.5 text-[0.62rem] font-medium tracking-[0.2em] uppercase', variant === 'dark' ? 'text-ink-muted' : 'text-ink-muted/70')}>
              Power Solutions
            </span>
          )}
        </span>
      )}
    </span>
  );
}
