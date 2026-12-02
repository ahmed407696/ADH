'use client';

import { ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { site } from '@/data/site';

export function Hero() {
  const { hero } = site;

  return (
    <section className="relative overflow-hidden bg-ink pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Atmospheric layers: grid texture, radial glow, glow blobs */}
      <div className="pointer-events-none absolute inset-0 bg-brand-radial" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-grid-fade bg-grid-40 [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]" aria-hidden />
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-brand/20 blur-[120px] animate-pulse-glow" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-brand-bright/10 blur-[140px]" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            <Zap className="h-3.5 w-3.5" aria-hidden />
            {hero.eyebrow}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-silver/70 sm:text-lg">{hero.subtitle}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={hero.primaryCta.href} size="lg">
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="outline" className="border-silver/25 text-silver hover:border-brand-bright hover:text-brand-bright">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-3 text-xs text-silver/55">
            <ShieldCheck className="h-4 w-4 text-brand-bright" aria-hidden />
            Precision engineering · Reliable power · Professional support
          </div>
        </div>

        {/* Hero image with framed glow */}
        <div className="relative animate-fade-in [animation-delay:150ms]">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand/30 via-transparent to-brand-bright/20 blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-3xl border border-ink-border shadow-card">
            <img
              src="/images/hero/generator-hero.jpg"
              alt="ADI HASH industrial electric generator set delivering reliable power"
              width={1200}
              height={900}
              loading="eager"
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Floating stat chips */}
          <div className="absolute -left-4 top-8 hidden rounded-2xl border border-ink-border bg-ink-soft/95 p-4 shadow-card backdrop-blur sm:block">
            <p className="font-display text-2xl font-bold text-brand-bright">5–2500 kVA</p>
            <p className="mt-1 text-xs text-silver/60">Full power range</p>
          </div>
          <div className="absolute -right-4 bottom-8 hidden rounded-2xl border border-ink-border bg-ink-soft/95 p-4 shadow-card backdrop-blur sm:block">
            <p className="font-display text-2xl font-bold text-brand-bright">24/7</p>
            <p className="mt-1 text-xs text-silver/60">Reliability focus</p>
          </div>
        </div>
      </div>

      {/* Stats band */}
      <div className="relative mx-auto mt-16 max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-border bg-ink-border sm:grid-cols-4">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="bg-ink-soft/80 p-6 text-center backdrop-blur">
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-silver/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
