/**
 * ADI HASH — GET /functions/quotes/list?status=&search=
 * Admin only. Returns paginated inquiry summaries.
 */
import { json, errorJson, handleCors, corsHeaders, supabaseAdmin, requireAdmin, audit } from '../../lib/shared.ts';

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  const admin = await requireAdmin(req);
  if (!admin || !admin.isAdmin) {
    return errorJson('Authentication required.', 401, 'unauthorized');
  }

  const url = new URL(req.url);
  const status = url.searchParams.get('status');
  const search = (url.searchParams.get('search') || '').trim().toLowerCase();

  const client = supabaseAdmin();
  let query = client
    .from('quotes')
    .select('id, reference, product_model, quantity, status, full_name, company, email, phone, country, created_at, application')
    .order('created_at', { ascending: false })
    .limit(100);

  if (status && status !== 'all') query = query.eq('status', status);
  if (search) {
    query = query.or(
      `full_name.ilike.%${search}%,company.ilike.%${search}%,email.ilike.%${search}%,reference.ilike.%${search}%,product_model.ilike.%${search}%`,
    );
  }

  const { data, error } = await query;
  if (error) {
    console.error('[quotes/list] error:', error.message);
    return errorJson('Could not load inquiries.', 500, 'storage_error');
  }

  await audit(client, admin, 'quotes_listed', { status, search });
  return json({ quotes: data ?? [], total: (data ?? []).length });
}
