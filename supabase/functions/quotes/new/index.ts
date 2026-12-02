/**
 * ADI HASH — POST /functions/quotes/new
 * ─────────────────────────────────────────
 * Create a quotation request.
 *
 * Security: bot heuristic + honeypot + rate limiting + Zod schema
 * validation (server is the authority). Attachments are validated and
 * referenced from the private storage bucket — never publicly accessible.
 */
import { quoteSchema, generateReference } from '../../../../shared/schema.ts';
import {
  json,
  errorJson,
  handleCors,
  corsHeaders,
  supabaseAdmin,
  rateLimited,
  clientIp,
  looksBot,
} from '../../lib/shared.ts';

const QUOTE_LIMIT = 5; // submissions
const QUOTE_WINDOW_MS = 15 * 60 * 1000; // per IP / 15 min

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  // 1. Bot heuristic (defense in depth)
  if (looksBot(req)) return errorJson('Request rejected.', 403, 'bot_detected');

  // 2. Rate limit per IP
  const ip = clientIp(req);
  if (rateLimited(`quote:${ip}`, QUOTE_LIMIT, QUOTE_WINDOW_MS)) {
    return errorJson('Too many submissions from your connection. Please try again later.', 429, 'rate_limited');
  }

  // 3. Parse + validate (server-side authority)
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return errorJson('Invalid request body.', 400, 'bad_request');
  }

  const parsed = quoteSchema.safeParse(payload);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return errorJson(first?.message || 'Invalid submission data.', 422, 'validation_error');
  }

  const data = parsed.data;

  // 4. Duplicate check: same email + identical requirements within 10 minutes
  const fingerprint = [
    data.email,
    data.productModel || '',
    data.requiredPowerKva || '',
    data.voltage || '',
    data.frequency || '',
  ]
    .join('|')
    .toLowerCase();

  const { data: recent } = await supabaseAdmin()
    .from('quotes')
    .select('id')
    .eq('email', data.email)
    .gte('created_at', new Date(Date.now() - 10 * 60 * 1000).toISOString())
    .maybeSingle();

  if (recent) {
    // Light-touch: compare by fingerprint stored in a column is overkill for the
    // free tier; reject only if the same person submits the identical request twice.
    const { data: same } = await supabaseAdmin()
      .from('quotes')
      .select('id, product_model, required_power_kva, voltage, frequency')
      .eq('email', data.email)
      .gte('created_at', new Date(Date.now() - 10 * 60 * 1000).toISOString());
    const identical = (same ?? []).some((row) =>
      [row.product_model || '', String(row.required_power_kva ?? ''), row.voltage || '', row.frequency || '']
        .join('|')
        .toLowerCase() === fingerprint,
    );
    if (identical) return errorJson('This looks like a duplicate submission.', 409, 'duplicate');
  }

  // 5. Validate attachment references (must exist in the private bucket)
  const attachments = data.attachments ?? [];
  for (const att of attachments) {
    if (!(ALLOWED_CONTENT_TYPES as readonly string[]).includes(att.contentType)) {
      return errorJson(`Unsupported file type for "${att.name}".`, 422, 'bad_file_type');
    }
    const ext = att.name.slice(att.name.lastIndexOf('.')).toLowerCase();
    if (!(ALLOWED_EXTENSIONS as readonly string[]).includes(ext)) {
      return errorJson(`Unsupported file extension for "${att.name}".`, 422, 'bad_file_type');
    }
    if (att.size > 10 * 1024 * 1024) {
      return errorJson(`File "${att.name}" exceeds the 10 MB limit.`, 422, 'file_too_large');
    }
    // Ensure the object actually exists in storage before referencing it.
    const { data: exists } = await supabaseAdmin()
      .storage
      .from('quote-attachments')
      .list(att.key.split('/').slice(0, -1).join('/') || '', { limit: 1 })
      .then((r) => r);
    if (!exists || !(exists.objects ?? []).some((o) => o.name === att.key.split('/').pop())) {
      return errorJson(`Attachment "${att.name}" could not be verified. Please re-upload it.`, 422, 'attachment_missing');
    }
  }

  // 6. Insert
  const reference = generateReference();
  const { data: inserted, error } = await supabaseAdmin()
    .from('quotes')
    .insert({
      reference,
      product_id: data.productId || null,
      product_model: data.productModel || null,
      required_power_kva: data.requiredPowerKva,
      required_power_kw: data.requiredPowerKw,
      voltage: data.voltage || null,
      frequency: data.frequency || null,
      phase: data.phase || null,
      fuel_type: data.fuelType || null,
      quantity: data.quantity,
      application: data.application || null,
      installation_location: data.installationLocation || null,
      technical_requirements: data.technicalRequirements || null,
      attachments,
      full_name: data.fullName,
      company: data.company || null,
      email: data.email,
      phone: data.phone,
      country: data.country || null,
      message: data.message || null,
      status: 'new',
    })
    .select('id, reference, status')
    .single();

  if (error) {
    console.error('[quotes/new] insert failed:', error.message);
    return errorJson('Submission could not be saved. Please try again.', 500, 'storage_error');
  }

  // 7. Send notification email (best-effort; never fails the submission)
  let emailSent = false;
  const resendKey = Deno.env.get('RESEND_API_KEY');
  if (resendKey) {
    try {
      const { Resend } = await import('resend');
      const resend = new Resend(resendKey);
      const from = Deno.env.get('QUOTE_NOTIFICATION_FROM') || 'ADI HASH <onboarding@resend.dev>';
      const subject = `New quotation request ${reference} — ${data.productModel || data.requiredPowerKva + ' kVA'}`;
      const text = [
        `New quotation request received.`,
        `Reference: ${reference}`,
        `Product: ${data.productModel || '—'}`,
        `Power: ${data.requiredPowerKva ?? '—'} kVA / ${data.requiredPowerKw ?? '—'} kW`,
        `Voltage: ${data.voltage || '—'} · ${data.frequency || '—'} · ${data.phase || '—'}`,
        `Fuel: ${data.fuelType || '—'} · Quantity: ${data.quantity}`,
        `Application: ${data.application || '—'}`,
        `Location: ${data.installationLocation || '—'}`,
        ``,
        `Contact: ${data.fullName} · ${data.email} · ${data.phone}`,
        data.company ? `Company: ${data.company}` : '',
        data.country ? `Country: ${data.country}` : '',
        data.technicalRequirements ? `Requirements: ${data.technicalRequirements}` : '',
        data.message ? `Message: ${data.message}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      await resend.emails.send({ from, to: from, subject, text });
      emailSent = true;
    } catch (err) {
      console.error('[quotes/new] email failed (submission preserved):', err);
    }
  }

  // 8. Audit
  const { audit } = await import('../../lib/shared.ts');
  await audit(supabaseAdmin(), { id: 'system', email: 'system', isAdmin: true }, 'quote_created', {
    reference,
    emailSent,
  });

  return json({ reference, status: 'new', emailSent }, 201);
}
