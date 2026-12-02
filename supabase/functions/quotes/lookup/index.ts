/**
 * ADI HASH — GET /functions/quotes/lookup?reference=...
 * Public reference lookup. Only the sanitized summary fields are returned
 * (status, model, timestamp) — never contact details.
 */
import { json, errorJson, handleCors, corsHeaders, supabaseAdmin, rateLimited, clientIp } from '../../lib/shared.ts';

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  const ip = clientIp(req);
  if (rateLimited(`lookup:${ip}`, 20, 15 * 60 * 1000)) {
    return errorJson('Too many lookups. Please try again later.', 429, 'rate_limited');
  }

  const url = new URL(req.url);
  const reference = (url.searchParams.get('reference') || '').trim().toUpperCase();
  if (!/^ADH-[A-Z2-9]{8}$/.test(reference)) {
    return errorJson('Enter a valid reference number (e.g. ADH-1A2B3C4D).', 422, 'bad_reference');
  }

  const { data, error } = await supabaseAdmin()
    .from('quotes')
    .select('reference, status, product_model, created_at')
    .eq('reference', reference)
    .maybeSingle();

  if (error) return errorJson('Lookup failed. Please try again.', 500, 'storage_error');
  if (!data) return errorJson('No inquiry found for this reference.', 404, 'not_found');

  return json({
    reference: data.reference,
    status: data.status,
    productModel: data.product_model,
    createdAt: data.created_at,
  });
}
