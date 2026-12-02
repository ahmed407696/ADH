/** Small formatting helpers shared across the UI. */

export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatPower(kva: number | null | undefined): string {
  if (kva == null) return '—';
  return `${kva.toLocaleString('en-US')} kVA`;
}

/** Class name combiner (tailwind-merge + clsx). */
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
