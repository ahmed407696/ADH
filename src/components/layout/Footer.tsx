'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { site } from '@/data/site';

export function Footer() {
  const { contact, social, nav, footer } = site;
  const whatsappHref = `https://wa.me/${contact.whatsapp.replace(/[^\d]/g, '')}`;

  const socials = (
    <div className="flex items-center gap-3">
      {[
        { key: 'facebook', href: social.facebook, label: 'Facebook' },
        { key: 'linkedin', href: social.linkedin, label: 'LinkedIn' },
        { key: 'instagram', href: social.instagram, label: 'Instagram' },
        { key: 'youtube', href: social.youtube, label: 'YouTube' },
        { key: 'x', href: social.x, label: 'X' },
      ]
        .filter((s) => s.href)
        .map((s) => (
          <a
            key={s.key}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-border text-silver/70 transition-colors hover:border-brand hover:text-brand"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ))}
    </div>
  );

  return (
    <footer className="border-t border-ink-border bg-ink-soft text-silver/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo variant="light" showTagline />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver/60">{footer.tagline}</p>
          <div className="mt-5">{socials}</div>
        </div>

        <nav aria-label="Footer" className="md:col-span-1">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-silver">Explore</h3>
          <ul className="space-y-2.5 text-sm">
            {nav.primary.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-silver/60 transition-colors hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={site.nav.cta.href} className="text-silver/60 transition-colors hover:text-brand">
                {site.nav.cta.label}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Products" className="md:col-span-1">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-silver">Products</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/products/" className="text-silver/60 transition-colors hover:text-brand">
                All Generators
              </Link>
            </li>
            <li>
              <Link href="/products/?category=industrial" className="text-silver/60 transition-colors hover:text-brand">
                Industrial Power
              </Link>
            </li>
            <li>
              <Link href="/products/?category=diesel" className="text-silver/60 transition-colors hover:text-brand">
                Diesel Generators
              </Link>
            </li>
            <li>
              <Link href="/products/?category=gas" className="text-silver/60 transition-colors hover:text-brand">
                Gas Generators
              </Link>
            </li>
            <li>
              <Link href="/products/?category=residential" className="text-silver/60 transition-colors hover:text-brand">
                Residential Backup
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-1">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-silver">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-start gap-2.5 text-silver/60 transition-colors hover:text-brand">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                {contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-start gap-2.5 text-silver/60 transition-colors hover:text-brand">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-silver/60 transition-colors hover:text-brand"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
                WhatsApp: {contact.whatsapp}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-silver/60">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              {contact.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-silver/50 sm:px-8 sm:flex-row">
          <p>{footer.legalNote}</p>
          <p className="text-silver/40">{footer.legalName} · {site.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
