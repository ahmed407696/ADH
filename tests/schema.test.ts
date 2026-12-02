/**
 * ADI HASH — unit tests (vitest)
 * ─────────────────────────────────
 * Critical validation + reference-generation logic used by the quote
 * system. Run: npm test
 */
import { describe, expect, it } from 'vitest';
import {
  quoteSchema,
  contactSchema,
  generateReference,
  looksLikeBot,
} from '../shared/schema';

describe('generateReference', () => {
  it('produces the ADH- prefix and 8 characters', () => {
    const ref = generateReference();
    expect(ref).toMatch(/^ADH-[A-Z2-9]{8}$/);
  });

  it('produces unique references across many calls', () => {
    const refs = new Set(Array.from({ length: 500 }, () => generateReference()));
    expect(refs.size).toBe(500);
  });
});

describe('quoteSchema', () => {
  const valid = {
    website: '',
    fullName: 'Amine Ben Salah',
    email: 'amine@example.com',
    phone: '+216 50 123 456',
    requiredPowerKva: '100',
    quantity: 2,
  };

  it('accepts a valid submission', () => {
    const result = quoteSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = quoteSchema.safeParse({ ...valid, email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid phone number', () => {
    const result = quoteSchema.safeParse({ ...valid, phone: 'abc' });
    expect(result.success).toBe(false);
  });

  it('rejects a honeypot field filled in (spam)', () => {
    const result = quoteSchema.safeParse({ ...valid, website: 'http://spam.example' });
    expect(result.success).toBe(false);
  });

  it('requires a name', () => {
    const result = quoteSchema.safeParse({ ...valid, fullName: '' });
    expect(result.success).toBe(false);
  });

  it('rejects quantity below 1', () => {
    const result = quoteSchema.safeParse({ ...valid, quantity: 0 });
    expect(result.success).toBe(false);
  });

  it('rejects a non-numeric kVA', () => {
    const result = quoteSchema.safeParse({ ...valid, requiredPowerKva: 'abc' });
    expect(result.success).toBe(false);
  });

  it('rejects an unsupported attachment type', () => {
    const result = quoteSchema.safeParse({
      ...valid,
      attachments: [{ name: 'evil.exe', key: 'k', size: 100, contentType: 'application/octet-stream' }],
    });
    expect(result.success).toBe(false);
  });

  it('normalizes whitespace in text fields', () => {
    const result = quoteSchema.safeParse({ ...valid, fullName: '  Amine    Ben  ' });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.fullName).toBe('Amine Ben');
  });
});

describe('contactSchema', () => {
  it('accepts a valid contact message', () => {
    const result = contactSchema.safeParse({
      website: '',
      fullName: 'Sara Ali',
      email: 'sara@example.com',
      message: 'I would like information about your generators.',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an empty message', () => {
    const result = contactSchema.safeParse({
      website: '',
      fullName: 'Sara Ali',
      email: 'sara@example.com',
      message: 'hi',
    });
    expect(result.success).toBe(false);
  });
});

describe('looksLikeBot', () => {
  it('flags empty user agents', () => {
    expect(looksLikeBot({ 'user-agent': '' })).toBe(true);
  });

  it('flags curl-like agents', () => {
    expect(looksLikeBot({ 'user-agent': 'curl/8.0' })).toBe(true);
  });

  it('allows realistic browser agents', () => {
    expect(
      looksLikeBot({ 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }),
    ).toBe(false);
  });
});
