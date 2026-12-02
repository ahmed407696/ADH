/**
 * ADI HASH — POST /functions/uploads/sign
 * ─────────────────────────────────────────
 * Issue a short-lived signed upload URL for one attachment.
 *
 * Validates the declared content type against a strict allowlist and
 * forces a safe UUID filename. The bucket is private; files are never
 * publicly readable.
 */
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
import { ALLOWED_CONTENT_TYPES, ALLOWED_EXTENSIONS } from '../../../../shared/schema.ts';
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
const BUCKET = 'quote-attachments';

function extOf(name: string): string {
  const i = name.lastIndexOf('.');
  return i >= 0 ? name.slice(i).toLowerCase() : '';
}

async function ensureBucket(client: ReturnType<typeof supabaseAdmin>) {
  const { data } = await client.storage.getBucket(BUCKET);
  if (data) return;
  const { error } = await client.storage.createBucket(BUCKET, { public: false });
  if (error) console.error('[uploads/sign] bucket creation failed:', error.message);
}

export default async function (req: Request): Promise<Response> {
  if (handleCors(req)) return new Response(null, { status: 204, headers: corsHeaders() });

  if (looksBot(req)) return errorJson('Request rejected.', 403, 'bot_detected');

  const ip = clientIp(req);
  if (rateLimited(`upload:${ip}`, 20, 15 * 60 * 1000)) {
    return errorJson('Too many upload requests. Please try again later.', 429, 'rate_limited');
  }

  let body: { name?: string; size?: number; contentType?: string };
  try {
    body = await req.json();
  } catch {
    return errorJson('Invalid request body.', 400, 'bad_request');
  }

  const { name, size, contentType } = body;
  if (!name || size == null || !contentType) return errorJson('Missing file metadata.', 400, 'bad_request');

  if (!(ALLOWED_CONTENT_TYPES as readonly string[]).includes(contentType)) {
    return errorJson('This file type is not allowed.', 422, 'bad_file_type');
  }
  if (!(ALLOWED_EXTENSIONS as readonly string[]).includes(extOf(name))) {
    return errorJson('This file extension is not allowed.', 422, 'bad_file_type');
  }
  if (size <= 0 || size > MAX_SIZE) {
    return errorJson('File size must be between 1 byte and 10 MB.', 422, 'file_too_large');
  }

  const client = supabaseAdmin();
  await ensureBucket(client);

  // Safe filename: UUID + sanitized extension. Never trust the raw name.
  const key = `${crypto.randomUUID()}${extOf(name)}`;

  const { data, error } = await client.storage.from(BUCKET).createSignedUploadUrl(key, 600);
  if (error || !data?.signedUrl) {
    console.error('[uploads/sign] signing failed:', error?.message);
    return errorJson('Upload could not be prepared. Please try again.', 500, 'storage_error');
  }

  return json({ uploadUrl: data.signedUrl, key }, 201);
}
