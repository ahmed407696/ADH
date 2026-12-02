/**
 * ADI HASH — POST /functions/contact/new
 * Contact page submission. Validated, rate-limited, honeypot-protected.
 */
import { contactSchema } from '../../../../shared/schema.ts';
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

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  if (looksBot(req)) return errorJson('Request rejected.', 403, 'bot_detected');

  const ip = clientIp(req);
  if (rateLimited(`contact:${ip}`, 5, 15 * 60 * 1000)) {
    return errorJson('Too many messages from your connection. Please try again later.', 429, 'rate_limited');
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return errorJson('Invalid request body.', 400, 'bad_request');
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return errorJson(parsed.error.issues[0]?.message || 'Invalid submission data.', 422, 'validation_error');
  }
  const data = parsed.data;

  // Store in the same secure pipeline as quotations (reused table semantics
  // via a dedicated insert; contact messages are stored for admin review).
  const { error } = await supabaseAdmin()
    .from('quotes')
    .insert({
      reference: `ADH-C${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      full_name: data.fullName,
      email: data.email,
      phone: data.phone || null,
      country: null,
      message: `[Contact] ${data.subject ? `${data.subject} — ` : ''}${data.message}`,
      status: 'new',
    });
  if (error) {
    console.error('[contact/new] insert failed:', error.message);
    return errorJson('Message could not be saved. Please try again.', 500, 'storage_error');
  }

  // Optional email notification
  const resendKey = Deno.env.get('RESEND_API_KEY');
  if (resendKey) {
    try {
      const { Resend } = await import('resend');
      const resend = new Resend(resendKey);
      const from = Deno.env.get('QUOTE_NOTIFICATION_FROM') || 'ADI HASH <onboarding@resend.dev>';
      await resend.emails.send({
        from,
        to: from,
        subject: `New contact message — ${data.subject || 'No subject'}`,
        text: [
          `New website contact message.`,
          `From: ${data.fullName} <${data.email}>`,
          data.phone ? `Phone: ${data.phone}` : '',
          ``,
          data.message,
        ]
          .filter(Boolean)
          .join('\n'),
      });
    } catch (err) {
      console.error('[contact/new] email failed:', err);
    }
  }

  return json({ status: 'received' }, 201);
}
