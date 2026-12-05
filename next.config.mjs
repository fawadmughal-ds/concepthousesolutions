/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  // Let browsers keep images, icons and scripts instead of downloading them on every visit.
  async headers() {
    const day = 86400;
    return [
      { source: '/assets/img/:path*', headers: [{ key: 'Cache-Control', value: `public, max-age=${30 * day}, stale-while-revalidate=${30 * day}` }] },
      { source: '/(og|icons)/:path*', headers: [{ key: 'Cache-Control', value: `public, max-age=${7 * day}, stale-while-revalidate=${30 * day}` }] },
      { source: '/assets/:file(.*\\.(?:png|webp|ico))', headers: [{ key: 'Cache-Control', value: `public, max-age=${7 * day}, stale-while-revalidate=${30 * day}` }] },
      { source: '/assets/:file(.*\\.js)', headers: [{ key: 'Cache-Control', value: `public, max-age=${day}, stale-while-revalidate=${7 * day}` }] },
    ];
  },
  // The old static site used .html file names; keep those addresses working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/service-:id.html', destination: '/services/:id', permanent: true },
      { source: '/:page(services|solutions|industries|approach|company|careers|contact|blog|faqs).html', destination: '/:page', permanent: true },
    ];
  },
};

export default nextConfig;
