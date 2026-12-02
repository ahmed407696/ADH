/**
 * ADI HASH — POST /functions/products/upsert
 * Admin only. Create or update a product (PRODUCTS_SOURCE=db mode).
 */
import { json, errorJson, handleCors, corsHeaders, supabaseAdmin, requireAdmin, audit } from '../lib/shared.ts';

const FIELDS = [
  'slug',
  'name',
  'model_number',
  'category',
  'power_kva',
  'power_kw',
  'voltage',
  'frequency',
  'phase',
  'engine_manufacturer',
  'alternator_manufacturer',
  'fuel_type',
  'cooling_system',
  'noise_level_db',
  'dimensions',
  'weight_kg',
  'description',
  'datasheet_url',
  'image_url',
  'gallery',
  'is_featured',
  'is_available',
  'sort_order',
];

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  const admin = await requireAdmin(req);
  if (!admin || !admin.isAdmin) return errorJson('Authentication required.', 401, 'unauthorized');

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return errorJson('Invalid request body.', 400, 'bad_request');
  }

  // Only allow known fields through (prevents mass-assignment).
  const cleaned: Record<string, unknown> = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) cleaned[field] = body[field];
  }
  if (!cleaned.slug || !cleaned.name) {
    return errorJson('Product slug and name are required.', 422, 'validation_error');
  }

  const client = supabaseAdmin();
  const { data, error } = await client
    .from('products')
    .upsert({ ...cleaned, updated_at: new Date().toISOString() }, { onConflict: 'slug' })
    .select('id, slug')
    .single();
  if (error) {
    console.error('[products/upsert] failed:', error.message);
    return errorJson('Could not save the product.', 500, 'storage_error');
  }

  await audit(client, admin, 'product_upsert', { slug: cleaned.slug });
  return json(data, 201);
}
