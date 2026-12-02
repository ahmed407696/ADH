'use client';

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Upload,
  X,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { quoteSchema } from '@shared/schema';
import { createQuote, signUpload, ApiError } from '@/lib/api';
import { getAvailableProducts, type Product } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_FILES = 5;
const ALLOWED_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/csv',
  'application/zip',
];

type StepId = 'power' | 'application' | 'contact' | 'review';

const STEPS: { id: StepId; label: string }[] = [
  { id: 'power', label: 'Power Requirements' },
  { id: 'application', label: 'Application' },
  { id: 'contact', label: 'Contact Details' },
  { id: 'review', label: 'Review' },
];

interface Attachment {
  name: string;
  key: string;
  size: number;
  contentType: string;
  status: 'uploading' | 'done' | 'error';
}

/** Form state: inputs are strings (converted to numbers by the schema at submit). */
interface QuoteFormState {
  website: string;
  productId: string;
  productModel: string;
  requiredPowerKva: string;
  requiredPowerKw: string;
  voltage: string;
  frequency: string;
  phase: string;
  fuelType: string;
  quantity: number;
  application: string;
  installationLocation: string;
  technicalRequirements: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  message: string;
}

const initialForm: QuoteFormState = {
  website: '',
  productId: '',
  productModel: '',
  requiredPowerKva: '',
  requiredPowerKw: '',
  voltage: '',
  frequency: '',
  phase: '',
  fuelType: '',
  quantity: 1,
  application: '',
  installationLocation: '',
  technicalRequirements: '',
  fullName: '',
  company: '',
  email: '',
  phone: '',
  country: '',
  message: '',
};

/** Client-side validation for one step (server re-validates everything). */
function validateStep(step: StepId, form: QuoteFormState): Record<string, string> {
  const errors: Record<string, string> = {};
  if (step === 'power') {
    const kva = form.requiredPowerKva === '' ? null : Number(form.requiredPowerKva);
    const kw = form.requiredPowerKw === '' ? null : Number(form.requiredPowerKw);
    if (kva == null && kw == null) errors.requiredPowerKva = 'Enter at least one power rating (kVA or kW).';
    if (kva != null && (!Number.isFinite(kva) || kva < 0.5 || kva > 100000)) errors.requiredPowerKva = 'Enter a valid kVA value.';
    if (kw != null && (!Number.isFinite(kw) || kw < 0.1 || kw > 100000)) errors.requiredPowerKw = 'Enter a valid kW value.';
    if (!form.voltage) errors.voltage = 'Select a voltage.';
    if (!form.frequency) errors.frequency = 'Select a frequency.';
    if (!form.phase) errors.phase = 'Select a phase.';
    if (!form.fuelType) errors.fuelType = 'Select a fuel type.';
    if (form.quantity < 1) errors.quantity = 'Quantity must be at least 1.';
  }
  if (step === 'application') {
    if (!form.application) errors.application = 'Select an application.';
  }
  if (step === 'contact') {
    const result = quoteSchema.safeParse({ ...form, website: '' });
    if (!result.success) {
      for (const issue of result.error.issues) {
        if (!errors[issue.path[0] as string]) errors[issue.path[0] as string] = issue.message;
      }
    }
  }
  return errors;
}

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">
      {children}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-red-600">{message}</p>;
}

export function QuoteForm() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState<QuoteFormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [consent, setConsent] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const productOptions = useMemo(() => getAvailableProducts(), []);
  const selectedProduct: Product | undefined = useMemo(
    () => productOptions.find((p) => p.slug === form.productId),
    [productOptions, form.productId],
  );

  const step = STEPS[stepIndex].id;

  function set<K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key as string]) return prev;
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  }

  /** Pre-fill technical defaults when a generator is chosen. */
  function onProductChange(slug: string) {
    const product = productOptions.find((p) => p.slug === slug);
    if (!product) {
      set('productId', '');
      set('productModel', '');
      return;
    }
    setForm((prev) => ({
      ...prev,
      productId: product.slug,
      productModel: product.modelNumber,
      requiredPowerKva: String(product.powerKva),
      requiredPowerKw: String(product.powerKw),
      voltage: product.voltage,
      frequency: product.frequency,
      phase: product.phase,
      fuelType: product.fuelType,
    }));
    setErrors((prev) => {
      const next = { ...prev };
      ['productId', 'requiredPowerKva', 'requiredPowerKw', 'voltage', 'frequency', 'phase', 'fuelType'].forEach(
        (k) => delete next[k],
      );
      return next;
    });
  }

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const incoming = Array.from(files);
    if (attachments.length + incoming.length > MAX_FILES) {
      setSubmitError(`You can attach up to ${MAX_FILES} files total.`);
      return;
    }
    setSubmitError('');

    for (const file of incoming) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setSubmitError(`"${file.name}" is not a supported file type (PDF, images, Office documents, CSV, ZIP).`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        setSubmitError(`"${file.name}" is too large. Maximum file size is 10 MB.`);
        continue;
      }
      const item: Attachment = {
        name: file.name,
        key: '',
        size: file.size,
        contentType: file.type,
        status: 'uploading',
      };
      setAttachments((prev) => [...prev, item]);

      // Request a signed upload URL and upload directly to private storage.
      signUpload({ name: file.name, size: file.size, contentType: file.type })
        .then((signed) =>
          fetch(signed.uploadUrl, {
            method: 'PUT',
            headers: { 'Content-Type': file.type },
            body: file,
          }).then(async (res) => {
            if (!res.ok) throw new Error('upload failed');
            setAttachments((prev) =>
              prev.map((a) =>
                a.name === file.name && a.status === 'uploading'
                  ? { ...a, key: signed.key, status: 'done' }
                  : a,
              ),
            );
          }),
        )
        .catch(() => {
          setAttachments((prev) =>
            prev.map((a) => (a.name === file.name && a.status === 'uploading' ? { ...a, status: 'error' } : a)),
          );
          setSubmitError(`Upload of "${file.name}" failed. You can remove it and try again.`);
        });
    }
  }

  function removeAttachment(name: string) {
    setAttachments((prev) => prev.filter((a) => a.name !== name));
  }

  function goNext() {
    const stepErrors = validateStep(step, form);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) {
      setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function goBack() {
    setStepIndex((i) => Math.max(i - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function submit() {
    const stepErrors = validateStep('contact', form);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setStepIndex(2);
      return;
    }
    if (!consent) {
      setSubmitError('Please confirm the privacy notice to continue.');
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    const payload = {
      ...form,
      website: form.website, // honeypot — must remain empty
      attachments: attachments
        .filter((a) => a.status === 'done')
        .map((a) => ({ name: a.name, key: a.key, size: a.size, contentType: a.contentType })),
    };

    try {
      const result = await createQuote(payload);
      router.push(`/quote/confirmation/?reference=${encodeURIComponent(result.reference)}`);
    } catch (err) {
      setStatus('idle');
      if (err instanceof ApiError && err.status === 429) {
        setSubmitError('Too many submissions from your connection. Please try again later.');
      } else if (err instanceof ApiError && err.status === 409) {
        setSubmitError('This looks like a duplicate submission. Please wait a moment and try again.');
      } else {
        setSubmitError(
          err instanceof Error ? err.message : 'Submission failed. Please check your details and try again.',
        );
      }
    }
  }

  const completed = (label: StepId) => STEPS.findIndex((s) => s.id === label) < stepIndex;

  return (
    <div className="rounded-3xl border border-ink-border bg-silver p-6 shadow-card sm:p-8">
      {/* Step indicator */}
      <ol className="mb-8 flex items-center gap-2">
        {STEPS.map((s, i) => (
          <li key={s.id} className="flex flex-1 items-center gap-2">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                i < stepIndex
                  ? 'border-brand bg-brand-gradient text-white'
                  : i === stepIndex
                    ? 'border-brand text-brand'
                    : 'border-ink-border text-ink-muted'
              }`}
              aria-hidden
            >
              {i < stepIndex ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span
              className={`hidden text-xs font-semibold sm:block ${
                i <= stepIndex ? 'text-ink' : 'text-ink-muted/60'
              }`}
            >
              {s.label}
            </span>
            {i < STEPS.length - 1 && <span className="h-px flex-1 bg-ink-border" aria-hidden />}
          </li>
        ))}
      </ol>

      {submitError && (
        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>{submitError}</span>
        </div>
      )}

      {/* ── Step 1: Power requirements ─────────────────────────────────── */}
      {step === 'power' && (
        <div className="space-y-6">
          <div>
            <Label htmlFor="productId">Generator model</Label>
            <select
              id="productId"
              value={form.productId}
              onChange={(e) => onProductChange(e.target.value)}
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            >
              <option value="">— Select a generator model (optional) —</option>
              {productOptions.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.modelNumber} — {p.name} ({p.powerKva} kVA)
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-ink-muted">
              Choosing a model pre-fills the technical specifications below — you can still adjust them.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="kva">Required power — kVA</Label>
              <input
                id="kva"
                type="number"
                min="0.5"
                step="0.1"
                inputMode="decimal"
                value={form.requiredPowerKva ?? ''}
                onChange={(e) => set('requiredPowerKva', e.target.value as QuoteFormState['requiredPowerKva'])}
                placeholder="e.g. 100"
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <FieldError message={errors.requiredPowerKva} />
            </div>
            <div>
              <Label htmlFor="kw">Required power — kW</Label>
              <input
                id="kw"
                type="number"
                min="0.1"
                step="0.1"
                inputMode="decimal"
                value={form.requiredPowerKw ?? ''}
                onChange={(e) => set('requiredPowerKw', e.target.value as QuoteFormState['requiredPowerKw'])}
                placeholder="e.g. 80"
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <FieldError message={errors.requiredPowerKw} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <Label htmlFor="voltage">Voltage</Label>
              <select
                id="voltage"
                value={form.voltage}
                onChange={(e) => set('voltage', e.target.value as QuoteFormState['voltage'])}
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              >
                <option value="">Select…</option>
                {['110V', '220V', '230V', '240V', '380V', '400V', '415V', '440V', 'Custom'].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
              <FieldError message={errors.voltage} />
            </div>
            <div>
              <Label htmlFor="frequency">Frequency</Label>
              <select
                id="frequency"
                value={form.frequency}
                onChange={(e) => set('frequency', e.target.value as QuoteFormState['frequency'])}
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              >
                <option value="">Select…</option>
                <option>50 Hz</option>
                <option>60 Hz</option>
                <option>Custom</option>
              </select>
              <FieldError message={errors.frequency} />
            </div>
            <div>
              <Label htmlFor="phase">Phase</Label>
              <select
                id="phase"
                value={form.phase}
                onChange={(e) => set('phase', e.target.value as QuoteFormState['phase'])}
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              >
                <option value="">Select…</option>
                <option>Single phase</option>
                <option>Three phase</option>
                <option>Custom</option>
              </select>
              <FieldError message={errors.phase} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="fuel">Fuel type</Label>
              <select
                id="fuel"
                value={form.fuelType}
                onChange={(e) => set('fuelType', e.target.value as QuoteFormState['fuelType'])}
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              >
                <option value="">Select…</option>
                <option>Diesel</option>
                <option>Natural gas</option>
                <option>Gasoline</option>
                <option>Bi-fuel</option>
                <option>LPG</option>
                <option>Custom</option>
              </select>
              <FieldError message={errors.fuelType} />
            </div>
            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <input
                id="quantity"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={form.quantity ?? 1}
                onChange={(e) => set('quantity', Number(e.target.value) as QuoteFormState['quantity'])}
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <FieldError message={errors.quantity} />
            </div>
          </div>
        </div>
      )}

      {/* ── Step 2: Application ─────────────────────────────────────────── */}
      {step === 'application' && (
        <div className="space-y-6">
          <div>
            <Label htmlFor="application">Application</Label>
            <select
              id="application"
              value={form.application}
              onChange={(e) => set('application', e.target.value as QuoteFormState['application'])}
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            >
              <option value="">Select an application…</option>
              {[
                'Industrial',
                'Construction',
                'Agriculture',
                'Healthcare',
                'Commercial',
                'Telecommunications',
                'Infrastructure',
                'Residential backup',
                'Other',
              ].map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
            <FieldError message={errors.application} />
          </div>

          <div>
            <Label htmlFor="location">Installation location</Label>
            <input
              id="location"
              type="text"
              value={form.installationLocation ?? ''}
              onChange={(e) => set('installationLocation', e.target.value)}
              placeholder="City, country (e.g. Sousse, Tunisia)"
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
            <FieldError message={errors.installationLocation} />
          </div>

          <div>
            <Label htmlFor="technical">Additional technical requirements</Label>
            <textarea
              id="technical"
              rows={4}
              value={form.technicalRequirements ?? ''}
              onChange={(e) => set('technicalRequirements', e.target.value)}
              placeholder="Automated transfer, remote monitoring, sound attenuation, parallel operation, special fuel requirements…"
              className="w-full resize-none rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
            <FieldError message={errors.technicalRequirements} />
          </div>

          <div>
            <Label>Supporting files (optional)</Label>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={ALLOWED_TYPES.join(',')}
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = '';
              }}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-dashed border-ink-border bg-white px-4 py-3 text-sm font-medium text-ink-muted transition-colors hover:border-brand hover:text-brand"
            >
              <Upload className="h-4 w-4" aria-hidden />
              Choose files (PDF, images, Office, CSV, ZIP — max 10 MB each)
            </button>

            {attachments.length > 0 && (
              <ul className="mt-3 space-y-2">
                {attachments.map((file) => (
                  <li
                    key={file.name}
                    className="flex items-center gap-3 rounded-xl border border-ink-border bg-white px-3 py-2.5"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
                    <span className="min-w-0 flex-1 truncate text-sm text-ink">{file.name}</span>
                    <span className="shrink-0 text-xs text-ink-muted">
                      {file.status === 'uploading' ? 'Uploading…' : `${(file.size / 1024 / 1024).toFixed(1)} MB`}
                    </span>
                    {file.status === 'error' && <Badge tone="amber">Failed</Badge>}
                    <button
                      type="button"
                      onClick={() => removeAttachment(file.name)}
                      className="shrink-0 text-ink-muted transition-colors hover:text-red-600"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* ── Step 3: Contact details ─────────────────────────────────────── */}
      {step === 'contact' && (
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="fullName">Full name *</Label>
              <input
                id="fullName"
                type="text"
                value={form.fullName}
                onChange={(e) => set('fullName', e.target.value)}
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <FieldError message={errors.fullName} />
            </div>
            <div>
              <Label htmlFor="company">Company</Label>
              <input
                id="company"
                type="text"
                value={form.company ?? ''}
                onChange={(e) => set('company', e.target.value)}
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <FieldError message={errors.company} />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="email">Email *</Label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                placeholder="name@company.com"
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <FieldError message={errors.email} />
            </div>
            <div>
              <Label htmlFor="phone">Phone *</Label>
              <input
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => set('phone', e.target.value)}
                placeholder="+216 00 000 000"
                className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
              />
              <FieldError message={errors.phone} />
            </div>
          </div>

          <div>
            <Label htmlFor="country">Country</Label>
            <input
              id="country"
              type="text"
              value={form.country ?? ''}
              onChange={(e) => set('country', e.target.value)}
              className="w-full rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
          </div>

          <div>
            <Label htmlFor="message">Additional message</Label>
            <textarea
              id="message"
              rows={3}
              value={form.message ?? ''}
              onChange={(e) => set('message', e.target.value)}
              className="w-full resize-none rounded-xl border border-ink-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand"
            />
            <FieldError message={errors.message} />
          </div>

          <label className="flex items-start gap-2.5 text-sm text-ink-muted">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-ink-border accent-brand"
            />
            <span>
              I agree that ADI HASH may process the information in this inquiry to respond to my request, as described
              in the{' '}
              <a href="/privacy/" className="font-semibold text-brand underline underline-offset-2">
                privacy policy
              </a>
              .
            </span>
          </label>
        </div>
      )}

      {/* ── Step 4: Review ──────────────────────────────────────────────── */}
      {step === 'review' && (
        <div className="space-y-5">
          <p className="text-sm text-ink-muted">Please review your inquiry before submitting.</p>
          <dl className="divide-y divide-ink-border/10 rounded-2xl border border-ink-border bg-white">
            {[
              ['Generator', selectedProduct ? `${selectedProduct.modelNumber} (${selectedProduct.powerKva} kVA)` : 'Custom / not specified'],
              ['Required power', `${form.requiredPowerKva || '—'} kVA · ${form.requiredPowerKw || '—'} kW`],
              ['Electrical', `${form.voltage || '—'} · ${form.frequency || '—'} · ${form.phase || '—'}`],
              ['Fuel type', form.fuelType || '—'],
              ['Quantity', String(form.quantity)],
              ['Application', form.application || '—'],
              ['Installation location', form.installationLocation || '—'],
              ['Technical requirements', form.technicalRequirements || '—'],
              ['Attachments', attachments.filter((a) => a.status === 'done').length ? `${attachments.filter((a) => a.status === 'done').length} file(s)` : 'None'],
              ['Name / company', `${form.fullName}${form.company ? ` · ${form.company}` : ''}`],
              ['Contact', `${form.email} · ${form.phone}`],
              ['Country', form.country || '—'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 px-5 py-3.5">
                <dt className="text-sm font-semibold text-ink-muted">{label}</dt>
                <dd className="text-sm font-medium text-ink text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Honeypot: hidden from users, checked server-side */}
      <div className="sr-only" aria-hidden>
        <label>
          Do not fill this field
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => set('website', e.target.value)}
          />
        </label>
      </div>

      {/* ── Navigation ──────────────────────────────────────────────────── */}
      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={goBack}
          disabled={stepIndex === 0 || status === 'submitting'}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          Back
        </Button>

        {step !== 'review' ? (
          <Button type="button" onClick={goNext}>
            Continue
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Button>
        ) : (
          <Button type="button" onClick={submit} disabled={status === 'submitting'}>
            {status === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Submitting…
              </>
            ) : (
              'Submit inquiry'
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
