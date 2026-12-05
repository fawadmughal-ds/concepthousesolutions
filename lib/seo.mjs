import { pages, site, practices, solutions, faqs } from './site.mjs';
import { keywordMap, topics } from './keywords.mjs';

// Set NEXT_PUBLIC_SITE_URL to the live domain (see .env.example).
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://concepthousesolutions.com').replace(/\/$/, '');
export const abs = (route) => siteUrl + (route === '/' ? '' : route);

// Public profiles, including the Google Business Profile, from lib/data.mjs
export const profiles = Object.values(site.social || {}).filter(Boolean);

export const ogSlug = (route) => (route === '/' ? 'home' : route.slice(1).replace(/\//g, '-'));
export const seoOf = (route) => ({ title: pages[route].title, desc: pages[route].desc, keywords: [], ...(keywordMap[route] || {}) });

export function metaFor(route) {
  const s = seoOf(route);
  const image = { url: `/og/${ogSlug(route)}.png`, width: 1200, height: 630, alt: s.title };
  return {
    title: { absolute: s.title },
    description: s.desc,
    keywords: s.keywords,
    alternates: { canonical: route },
    openGraph: { title: s.title, description: s.desc, url: route, siteName: site.name, type: 'website', locale: 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title: s.title, description: s.desc, images: [image.url] },
  };
}

const org = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': siteUrl + '/#organization',
  name: site.name,
  alternateName: site.short,
  url: siteUrl,
  logo: { '@type': 'ImageObject', url: siteUrl + '/assets/logo.png' },
  image: siteUrl + '/og/home.png',
  description: site.description,
  slogan: site.tagline,
  knowsAbout: topics,
  ...(site.country ? { areaServed: { '@type': 'Country', name: site.country } } : {}),
  ...(site.email ? { email: site.email } : {}),
  ...(site.phone ? { telephone: site.phone } : {}),
  ...(site.address ? { address: { '@type': 'PostalAddress', streetAddress: site.address, ...(site.city ? { addressLocality: site.city } : {}), ...(site.country ? { addressCountry: site.country } : {}) } } : {}),
  ...(site.hours ? { openingHours: site.hours } : {}),
  ...(site.social?.google ? { hasMap: site.social.google } : {}),
  ...(site.email ? { contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, ...(site.phone ? { telephone: site.phone } : {}), availableLanguage: ['English'] } } : {}),
  sameAs: profiles,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: practices.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.title, url: abs('/services/' + p.id) } })),
  },
};

const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, route], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(route) })),
});
const faqPage = () => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

// Structured data (schema.org) for search engines, per page
export function schemaFor(route) {
  const s = seoOf(route);
  const short = pages[route].title.split(' | ')[0];
  const graph = [org, { '@type': 'WebSite', '@id': siteUrl + '/#website', url: siteUrl, name: site.name, inLanguage: 'en', publisher: { '@id': org['@id'] } }];
  graph.push({
    '@type': route === '/contact' ? 'ContactPage' : route === '/company' ? 'AboutPage' : route === '/services' ? 'CollectionPage' : 'WebPage',
    '@id': abs(route) + '#webpage', url: abs(route), name: s.title, description: s.desc, inLanguage: 'en',
    isPartOf: { '@id': siteUrl + '/#website' }, about: { '@id': org['@id'] },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${siteUrl}/og/${ogSlug(route)}.png` },
  });
  if (route === '/') {
    graph.push(faqPage());
  } else if (route.startsWith('/services/')) {
    const pr = practices.find((x) => '/services/' + x.id === route);
    graph.push({
      '@type': 'Service', name: pr.title, description: pr.intro, serviceType: pr.title, url: abs(route), provider: { '@id': org['@id'] },
      image: `${siteUrl}/assets/img/practice-${pr.id}.webp`,
      ...(site.country ? { areaServed: { '@type': 'Country', name: site.country } } : {}),
      hasOfferCatalog: { '@type': 'OfferCatalog', name: pr.title, itemListElement: pr.services.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })) },
    });
    graph.push(crumbs([['Home', '/'], ['Services', '/services'], [pr.title, route]]));
  } else {
    if (route === '/solutions') {
      graph.push({ '@type': 'ItemList', name: 'Solutions', itemListElement: solutions.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.title, url: abs('/solutions') + '#' + x.id })) });
    }
    graph.push(crumbs([['Home', '/'], [short, route]]));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
