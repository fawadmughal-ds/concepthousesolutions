import { llmsFullTxt } from '@/lib/llms.mjs';
import { siteUrl } from '@/lib/seo.mjs';

export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsFullTxt(siteUrl), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
