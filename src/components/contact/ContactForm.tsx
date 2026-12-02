'use client';

import { useState } from 'react';
import { Loader2, Send, AlertTriangle, Mail, Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { contactSchema, type ContactInput } from '@shared/schema';
import { createContact, ApiError } from '@/lib/api';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';

export function ContactForm() {
  const [form, setForm] = useState<ContactInput>({
    website: '',
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  function set<K extends keyof ContactInput>(key: K, value: ContactInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key as string]) return prev;
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = contactSchema.safeParse({ ...form, website: '' });
    if (!result.success) {
      const stepErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        if (!stepErrors[issue.path[0] as string]) stepErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(stepErrors);
      setStatus('error');
      setErrorMessage('Please complete the required fields correctly.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    try {
      await createContact(result.data);
      setStatus('success');
      setForm({ website: '', fullName: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof ApiError ? err.message : 'Message could not be sent. Please try again or email us directly.',
      );
    }
  }

  const { contact } = site;
  const whatsappHref = `https://wa.me/${contact.whatsapp.replace(/[^\d]/g, '')}`;

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-500">
          <Send className="h-6 w-6" aria-hidden />
        </div>
        <h2 className="mt-5 font-display text-xl font-bold text-ink">Message sent</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Thank you for reaching out. We have received your message and will reply as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ink-border bg-silver p-6 shadow-card sm:p-8">
      {errorMessage && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={submit} noValidate className="space-y-5">
        {/* Honeypot */}
        <div className="sr-only" aria-hidden>
          <input
            type="text"
            tabIndex={-1}
            value={form.website}
            onChange={(e) => set('website', e.target.value)}
            aria-hidden
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-ink">Full name *</label>
            <input
              id="fullName"
              type="text"
              value={form.fullName}
              onChange={(e) => set('fullName', e.target.value)}
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
            {errors.fullName && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">Email *</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
            {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">Phone</label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => set('phone', e.target.value)}
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
            {errors.phone && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-ink">Subject</label>
            <input
              id="subject"
              type="text"
              value={form.subject}
              onChange={(e) => set('subject', e.target.value)}
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">Message *</label>
          <textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={(e) => set('message', e.target.value)}
            className="w-full resize-none rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            placeholder="How can we help you?"
          />
          {errors.message && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>}
        </div>

        <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full">
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden />
              Send message
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 grid gap-3 border-t border-ink-border/10 pt-6 sm:grid-cols-2">
        <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 text-sm text-ink-muted transition-colors hover:text-brand">
          <Mail className="h-4 w-4" /> {contact.email}
        </a>
        <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center gap-2.5 text-sm text-ink-muted transition-colors hover:text-brand">
          <Phone className="h-4 w-4" /> {contact.phone}
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-ink-muted transition-colors hover:text-brand">
          <MessageCircle className="h-4 w-4" /> WhatsApp {contact.whatsapp}
        </a>
        <p className="flex items-center gap-2.5 text-sm text-ink-muted">
          <Clock className="h-4 w-4" /> {contact.workingHours}
        </p>
      </div>
    </div>
  );
}
