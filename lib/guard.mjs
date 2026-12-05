// Small input and abuse guards shared by the API routes.

const hits = new Map();

/** In-memory limit per visitor address. Good for one server; use a shared store if you run several. */
export function allow(request, bucket, limit, windowMs) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'local';
  const key = bucket + ':' + ip;
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (list.length >= limit) { hits.set(key, list); return false; }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return true;
}

export const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
export const oneLine = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ');
export const isEmail = (v) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(v) && v.length <= 200;

export async function readJson(request, maxBytes = 40000) {
  try {
    const raw = await request.text();
    if (raw.length > maxBytes) return null;
    const body = JSON.parse(raw);
    return body && typeof body === 'object' ? body : null;
  } catch {
    return null;
  }
}

export const fail = (status, error) => Response.json({ ok: false, error }, { status });
