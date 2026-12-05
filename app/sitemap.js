import { pages, practices } from '@/lib/site.mjs';
import { siteUrl, abs, ogSlug } from '@/lib/seo.mjs';

const built = new Date();

export default function sitemap() {
  return Object.keys(pages)
    .filter((route) => route !== '/404')
    .map((route) => {
      const practice = practices.find((p) => '/services/' + p.id === route);
      return {
        url: abs(route),
        lastModified: built,
        changeFrequency: route === '/' ? 'weekly' : 'monthly',
        priority: route === '/' ? 1 : route === '/services' || route === '/contact' ? 0.9 : route.startsWith('/services/') ? 0.8 : route.startsWith('/blog/') ? 0.6 : 0.7,
        images: [`${siteUrl}/og/${ogSlug(route)}.png`, ...(practice ? [`${siteUrl}/assets/img/practice-${practice.id}.webp`] : []), ...(route.startsWith('/blog/') ? [`${siteUrl}/assets/img/${ogSlug(route)}.webp`] : []), ...(route === '/blog' || route === '/faqs' ? [`${siteUrl}/assets/img${route}.webp`] : [])],
      };
    });
}
