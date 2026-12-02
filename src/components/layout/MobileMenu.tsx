'use client';

import Link from 'next/link';
import { X, Zap, Phone, Mail, MapPin } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { site } from '@/data/site';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onClose} />
      <nav className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-ink-soft shadow-2xl">
        <div className="flex items-center justify-between border-b border-ink-border px-5 py-4">
          <Logo variant="light" />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-border text-silver"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="space-y-1">
            {site.nav.primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-silver/90 hover:bg-ink-card hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-ink-border pt-5">
            <Button href={site.nav.cta.href} onClick={onClose} size="lg" className="w-full">
              <Zap className="h-4 w-4" aria-hidden />
              {site.nav.cta.label}
            </Button>
          </div>

          <div className="mt-6 space-y-3 border-t border-ink-border pt-5 text-sm">
            <a href={`mailto:${site.contact.email}`} className="flex items-center gap-2.5 text-silver/70 hover:text-brand">
              <Mail className="h-4 w-4" />
              {site.contact.email}
            </a>
            <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2.5 text-silver/70 hover:text-brand">
              <Phone className="h-4 w-4" />
              {site.contact.phone}
            </a>
            <p className="flex items-center gap-2.5 text-silver/70">
              <MapPin className="h-4 w-4" />
              {site.contact.address}
            </p>
          </div>
        </div>
      </nav>
    </div>
  );
}
