import { Hero } from '@/components/home/Hero';
import { BrandIntro } from '@/components/home/BrandIntro';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { Advantages } from '@/components/home/Advantages';
import { Industries } from '@/components/home/Industries';
import { WhyChoose } from '@/components/home/WhyChoose';
import { CtaBand } from '@/components/home/CtaBand';
import { Container, Section } from '@/components/ui/Section';
import { QuoteForm } from '@/components/quote/QuoteForm';
import { site } from '@/data/site';
import { Zap, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { contact } = site;

  return (
    <>
      <Hero />
      <BrandIntro />
      <CategoryGrid />
      <FeaturedProducts />
      <Advantages />
      <Industries />
      <WhyChoose />

      {/* Quote section: form + supporting panel */}
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Request a quote</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Tell Us Your Power Needs
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-silver/70">
                Share your requirements and our team will prepare a tailored, professional quotation — fast and
                obligation-free. Every inquiry receives a unique reference number so you can track it anytime.
              </p>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-ink-border bg-ink-soft p-5">
                <h3 className="font-display text-base font-bold text-white">Why request a quote?</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-silver/70">
                  {[
                    'Correct sizing for your application',
                    'Technical specifications tailored to your site',
                    'Fast, professional response',
                    'No obligation — no pressure',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Zap className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-ink-border bg-ink-soft p-5">
                <h3 className="font-display text-base font-bold text-white">Talk to us directly</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-silver/70">
                  <li>
                    <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 transition-colors hover:text-brand">
                      <Mail className="h-4 w-4" />
                      {contact.email}
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2.5 transition-colors hover:text-brand">
                      <Phone className="h-4 w-4" />
                      {contact.phone}
                    </a>
                  </li>
                  <li>
                    <Link href="/contact/" className="flex items-center gap-2.5 transition-colors hover:text-brand">
                      <Zap className="h-4 w-4" />
                      Visit our contact page
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-10">
            <QuoteForm />
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
