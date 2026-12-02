/**
 * ADI HASH — GET /functions/products/list
 * Admin only. Product catalogue (used when PRODUCTS_SOURCE=db).
 */
import { json, errorJson, handleCors, corsHeaders, supabaseAdmin, requireAdmin } from '../lib/shared.ts';

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  const admin = await requireAdmin(req);
  if (!admin || !admin.isAdmin) return errorJson('Authentication required.', 401, 'unauthorized');

  const { data, error } = await supabaseAdmin().from('products').select('*').order('sort_order', { ascending: true });
  if (error) return errorJson('Could not load products.', 500, 'storage_error');
  return json(data ?? []);
}
