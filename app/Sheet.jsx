import { pages } from '@/lib/site.mjs';
import { schemaFor } from '@/lib/seo.mjs';

// One full page: header, main content and footer, rendered to HTML on the server.
export default function Sheet({ route }) {
  const p = pages[route];
  return (
    <>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: p.header }} />
      <main id="main" dangerouslySetInnerHTML={{ __html: p.body }} />
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: p.footer }} />
      {route !== '/404' && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(route)).replace(/</g, '\\u003c') }} />
      )}
    </>
  );
}
