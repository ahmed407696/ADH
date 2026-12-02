/**
 * ADI HASH — DELETE /functions/products/delete?id=...
 * Admin only. Delete a product (PRODUCTS_SOURCE=db mode).
 */
import { json, errorJson, handleCors, corsHeaders, supabaseAdmin, requireAdmin, audit } from '../lib/shared.ts';

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  const admin = await requireAdmin(req);
  if (!admin || !admin.isAdmin) return errorJson('Authentication required.', 401, 'unauthorized');

  const url = new URL(req.url);
  const id = url.searchParams.get('id') || '';
  if (!id) return errorJson('Missing product id.', 400, 'bad_request');

  const client = supabaseAdmin();
  const { error } = await client.from('products').delete().eq('id', id);
  if (error) return errorJson('Could not delete the product.', 500, 'storage_error');

  await audit(client, admin, 'product_delete', { id });
  return json({ ok: true });
}
