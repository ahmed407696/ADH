/**
 * ADI HASH — shared validation schemas (Zod)
 * ─────────────────────────────────────────────
 * IMPORTANT: this file is imported by BOTH the Next.js frontend and the
 * Supabase Edge Functions. Server-side validation is the authority; the
 * client copy only improves UX. Keep both sides using this same file.
 *
 * All user input is validated here: no unvalidated data ever reaches the
 * database, which is the foundation of our XSS / injection defense.
 */
import { z } from 'zod';

// ── Reusable primitives ───────────────────────────────────────────────────

/** Strip and normalize text; enforces min/max length, collapses whitespace. */
export const text = (max: number, min = 0) =>
  z
    .string()
    .trim()
    .min(min, `Must be at least ${min} characters`)
    .max(max, `Must be at most ${max} characters`)
    .transform((v) => v.replace(/\s+/g, ' '));

/** Lenient phone: digits, spaces, +, -, ( ), up to 20 chars. */
export const phoneSchema = z
  .string()
  .trim()
  .max(20)
  .regex(/^[+()\d\s-]{6,20}$/, 'Enter a valid phone number');

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email('Enter a valid email address')
  .max(200);

// ── Enum-like selects (free-form text, but capped & normalized) ───────────

export const voltageOptions = ['110V', '220V', '230V', '240V', '380V', '400V', '415V', '440V', 'Custom'] as const;
export const frequencyOptions = ['50 Hz', '60 Hz', 'Custom'] as const;
export const phaseOptions = ['Single phase', 'Three phase', 'Custom'] as const;
export const fuelOptions = ['Diesel', 'Natural gas', 'Gasoline', 'Bi-fuel', 'LPG', 'Custom'] as const;
export const applicationOptions = [
  'Industrial',
  'Construction',
  'Agriculture',
  'Healthcare',
  'Commercial',
  'Telecommunications',
  'Infrastructure',
  'Residential backup',
  'Other',
] as const;

export const voltageSchema = z.enum(voltageOptions);
export const frequencySchema = z.enum(frequencyOptions);
export const phaseSchema = z.enum(phaseOptions);
export const fuelSchema = z.enum(fuelOptions);
export const applicationSchema = z.enum(applicationOptions);

// ── Quote / inquiry submission ────────────────────────────────────────────

/** Allowed attachment content types (client + server enforce the same list). */
export const ALLOWED_CONTENT_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/csv',
  'application/zip',
] as const;

/** Allowed attachment file extensions. */
export const ALLOWED_EXTENSIONS = [
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.xls',
  '.xlsx',
  '.doc',
  '.docx',
  '.csv',
  '.zip',
] as const;

export const quoteAttachmentSchema = z.object({
  name: text(120),
  key: text(200),
  size: z.number().int().min(1).max(10 * 1024 * 1024),
  contentType: z
    .string()
    .refine((v) => (ALLOWED_CONTENT_TYPES as readonly string[]).includes(v), 'Unsupported file type'),
});

export const quoteSchema = z
  .object({
    // Hidden honeypot field: must stay empty. Bots fill it in.
    website: z.string().max(200).optional().default(''),

    productId: text(120).optional().or(z.literal('')),
    productModel: text(120).optional().or(z.literal('')),

    requiredPowerKva: z
      .preprocess((v) => (v === '' || v == null ? undefined : Number(v)), z.number().min(0.5, 'Power must be at least 0.5 kVA').max(100000, 'Enter a valid power value').optional()),
    requiredPowerKw: z
      .preprocess((v) => (v === '' || v == null ? undefined : Number(v)), z.number().min(0.1).max(100000).optional()),

    voltage: voltageSchema.optional().or(z.literal('')),
    frequency: frequencySchema.optional().or(z.literal('')),
    phase: phaseSchema.optional().or(z.literal('')),
    fuelType: fuelSchema.optional().or(z.literal('')),

    quantity: z
      .union([z.string(), z.number()])
      .transform((v) => (v === '' || v == null ? 1 : v))
      .transform((v) => Number(v))
      .pipe(z.number().int().min(1, 'Quantity must be at least 1').max(10000, 'Enter a valid quantity')),

    application: applicationSchema.optional().or(z.literal('')),
    installationLocation: text(200).optional().or(z.literal('')),
    technicalRequirements: text(2000).optional().or(z.literal('')),

    attachments: z.array(quoteAttachmentSchema).max(5, 'Attach up to 5 files').optional().default([]),

    // Contact details
    fullName: text(100, 2),
    company: text(150).optional().or(z.literal('')),
    email: emailSchema,
    phone: phoneSchema,
    country: text(100).optional().or(z.literal('')),
    message: text(2000).optional().or(z.literal('')),
  })
  .refine((d) => !d.website, { message: 'Spam detected', path: ['website'] });

export type QuoteInput = z.infer<typeof quoteSchema>;

// ── Contact page form ──────────────────────────────────────────────────────

export const contactSchema = z
  .object({
    website: z.string().max(200).optional().default(''),
    fullName: text(100, 2),
    email: emailSchema,
    phone: phoneSchema.optional().or(z.literal('')),
    subject: text(150).optional().or(z.literal('')),
    message: text(2000, 5),
  })
  .refine((d) => !d.website, { message: 'Spam detected', path: ['website'] });

export type ContactInput = z.infer<typeof contactSchema>;

// ── Attachment upload metadata (returned by the signing function) ──────────

export const signedUploadSchema = z.object({
  uploadUrl: z.string().url(),
  key: text(200),
  publicUrl: z.string().url().optional(),
});

// ── Shared helpers ──────────────────────────────────────────────────────────

/** True when a request looks like a bot (basic heuristic + honeypot). */
export function looksLikeBot(headers: Record<string, string | undefined>): boolean {
  const ua = (headers['user-agent'] || '').toLowerCase();
  if (!ua || ua.length < 20) return true;
  return /bot|crawler|spider|curl|wget|httpclient|python-requests/.test(ua);
}

/** Generate a unique human-readable inquiry reference, e.g. ADH-7F3K9Q2X. */
export function generateReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no ambiguous chars
  let out = '';
  const buf = new Uint32Array(8);
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(buf);
  } else {
    for (let i = 0; i < buf.length; i++) buf[i] = Math.floor(Math.random() * 2 ** 32);
  }
  for (let i = 0; i < 8; i++) out += alphabet[buf[i] % alphabet.length];
  return `ADH-${out}`;
}
