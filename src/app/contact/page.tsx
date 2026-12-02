import type { Metadata } from 'next';
import { Mail, Phone, MessageCircle, MapPin, Clock, Zap } from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { ContactForm } from '@/components/contact/ContactForm';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact ADI HASH — Generator Sales & Support',
  description:
    'Contact ADI HASH for generator sales, quotations, and support. Reach us by email, phone, or WhatsApp — we are here to help with your power generation needs.',
};

export default function ContactPage() {
  const { contact } = site;
  const whatsappHref = `https://wa.me/${contact.whatsapp.replace(/[^\d]/g, '')}`;

  const details = [
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: 'WhatsApp', value: contact.whatsapp, href: whatsappHref },
    { icon: MapPin, label: 'Location', value: contact.address, href: undefined },
    { icon: Clock, label: 'Working hours', value: contact.workingHours, href: undefined },
  ];

  return (
    <>
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Contact us"
            title="Let's Talk Power"
            subtitle="Whether you need a quotation, technical guidance, or support for an existing installation, the ADI HASH team is ready to help."
            light
          />

          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-5">
                {details.map((d) => (
                  <div
                    key={d.label}
                    className="flex items-start gap-4 rounded-2xl border border-ink-border bg-ink-soft p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <d.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-silver/50">{d.label}</p>
                      {d.href ? (
                        <a
                          href={d.href}
                          target={d.label === 'WhatsApp' ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="mt-1 block break-words text-sm font-medium text-silver transition-colors hover:text-brand"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="mt-1 break-words text-sm font-medium text-silver">{d.value}</p>
                      )}
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl border border-ink-border bg-ink-soft p-5">
                  <h3 className="font-display text-base font-bold text-white">Response time</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silver/70">{contact.responseTime}</p>
                </div>

                <div className="rounded-2xl border border-brand/30 bg-brand/10 p-5">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-brand" aria-hidden />
                    <h3 className="font-display text-base font-bold text-white">Need a quotation?</h3>
                  </div>
                  <p className="mt-2 text-sm text-silver/70">
                    For tailored generator pricing, use our quotation form for the fastest response.
                  </p>
                  <Button href="/quote/" size="sm" className="mt-4 w-full">
                    Request a Quote
                  </Button>
                </div>

                {/* Map placeholder */}
                <div className="overflow-hidden rounded-2xl border border-ink-border">
                  <div className="relative h-44 bg-ink-card bg-grid-fade bg-grid-40 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="mx-auto h-6 w-6 text-brand" aria-hidden />
                      <p className="mt-2 text-sm text-silver/70">{contact.address}</p>
                      <p className="mt-1 text-xs text-silver/45">Map integration placeholder — add your embedded map here</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
