/**
 * ADI HASH — GET /functions/quotes/get?id=...
 * Admin only. Full inquiry detail for the dashboard.
 */
import { json, errorJson, handleCors, corsHeaders, supabaseAdmin, requireAdmin } from '../../lib/shared.ts';

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  const admin = await requireAdmin(req);
  if (!admin || !admin.isAdmin) return errorJson('Authentication required.', 401, 'unauthorized');

  const url = new URL(req.url);
  const id = url.searchParams.get('id') || '';
  if (!id) return errorJson('Missing inquiry id.', 400, 'bad_request');

  const { data, error } = await supabaseAdmin().from('quotes').select('*').eq('id', id).maybeSingle();
  if (error) return errorJson('Could not load the inquiry.', 500, 'storage_error');
  if (!data) return errorJson('Inquiry not found.', 404, 'not_found');

  return json(data);
}
