/**
 * ADI HASH — PATCH /functions/quotes/status
 * Admin only. Body: { id, status }. Every change is written to audit_log.
 */
import { json, errorJson, handleCors, corsHeaders, supabaseAdmin, requireAdmin, audit } from '../../lib/shared.ts';

const VALID_STATUSES = ['new', 'in_review', 'quoted', 'won', 'lost', 'archived'];

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  const admin = await requireAdmin(req);
  if (!admin || !admin.isAdmin) return errorJson('Authentication required.', 401, 'unauthorized');

  let body: { id?: string; status?: string };
  try {
    body = await req.json();
  } catch {
    return errorJson('Invalid request body.', 400, 'bad_request');
  }

  const { id, status } = body;
  if (!id || !status) return errorJson('Missing id or status.', 400, 'bad_request');
  if (!VALID_STATUSES.includes(status)) return errorJson('Invalid status value.', 422, 'validation_error');

  const client = supabaseAdmin();
  const { data: existing, error: findError } = await client.from('quotes').select('reference').eq('id', id).maybeSingle();
  if (findError) return errorJson('Could not update the inquiry.', 500, 'storage_error');
  if (!existing) return errorJson('Inquiry not found.', 404, 'not_found');

  const { error } = await client.from('quotes').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
  if (error) {
    console.error('[quotes/status] update failed:', error.message);
    return errorJson('Could not update the inquiry.', 500, 'storage_error');
  }

  await audit(client, admin, 'quote_status_change', { id, from: 'see_audit', to: status, reference: existing.reference });
  return json({ status });
}
