import type { Metadata } from 'next';
import { Container, Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Privacy Policy — ADI HASH',
  description: 'How ADI HASH collects, uses, and protects personal information submitted through the website.',
};

const sections = [
  {
    title: '1. Introduction',
    body: 'This privacy policy explains how ADI HASH ("we", "us") collects, uses, and protects personal information when visitors use this website, including when they submit a quotation request or contact us. We collect only the information needed to respond to your request.',
  },
  {
    title: '2. Information we collect',
    body: 'When you submit a quotation request or contact form, we collect the information you provide: name, company, email, phone, country, and any technical requirements or attachments you choose to share. We also automatically receive technical information such as IP address for security and spam-prevention purposes.',
  },
  {
    title: '3. How we use your information',
    body: 'We use your information solely to review your request, prepare a quotation, and respond to your inquiry. We do not sell personal information to third parties. Attachments you upload are stored securely and shared only with the ADI HASH team members who need them to process your request.',
  },
  {
    title: '4. Data security',
    body: 'All submissions are transmitted over encrypted connections (HTTPS). Inquiries are stored in a secure, access-restricted database accessible only to authorized ADI HASH staff. Uploaded files are stored in private storage and are not publicly accessible. We apply validation, access controls, and monitoring to protect your data.',
  },
  {
    title: '5. Data retention',
    body: 'We retain inquiry records for as long as needed to respond to your request, manage our relationship with you, and comply with legal obligations. You may request deletion of your information by contacting us.',
  },
  {
    title: '6. Your rights',
    body: 'You may request access to, correction of, or deletion of the personal information we hold about you, or ask questions about how your information is processed, by contacting us using the details in the Contact section.',
  },
  {
    title: '7. Contact',
    body: 'For privacy-related requests or questions, contact ADI HASH using the email address published in the footer of this website. This policy is a placeholder — have it reviewed by a legal professional before launch to ensure compliance with the data protection laws applicable to your business and region.',
  },
];

export default function PrivacyPage() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl py-24">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white">Privacy Policy</h1>
            <p className="mt-4 text-sm text-silver/55">Last updated: November 28, 2026</p>

            <div className="mt-10 space-y-8">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="font-display text-lg font-bold text-white">{section.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-silver/70">{section.body}</p>
                </section>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
