// llms.txt: a plain Markdown summary of the site for AI assistants (ChatGPT, Gemini, Claude, Perplexity).
// Built from the same content as the pages, so it never goes out of date.
import * as d from './data.mjs';
import { sections } from './knowledge.mjs';
import { keywordMap } from './keywords.mjs';
import { posts } from './blog.mjs';

const { site, practices, solutions, industries } = d;

export function llmsTxt(siteUrl) {
  const u = (route) => siteUrl + (route === '/' ? '' : route);
  const where = site.country ? ` based in ${[site.city, site.country].filter(Boolean).join(', ')}` : '';
  const profiles = Object.entries(site.social || {}).filter(([, v]) => v);
  const label = { google: 'Google Business Profile', linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram', github: 'GitHub' };
  return `# ${site.name}

> ${site.name} is an enterprise software house${where}. It designs, builds and supports software for organisations: custom software, web and mobile apps, ERP and CRM systems, AI chatbots and agents, cloud and DevOps, cybersecurity, UI/UX and e-commerce, digital marketing and managed IT services.

Key facts:
- Name: ${site.name} (also written "${site.short}")
- Type: software house and IT services company
- Offer: ${practices.reduce((n, p) => n + p.services.length, 0)} services in ${practices.length} practices, ${solutions.length} packaged solutions, ${industries.length} industries served
- How it works: a six-stage delivery process (${d.process.map((s) => s.name).join(', ')}), with clients owning the source code
- Engagement models: ${d.engagement.map((e) => e.title).join(', ')}
- Contact: ${site.email}${site.phone ? ', ' + site.phone : ''} or ${u('/contact')}
${site.address ? '- Address: ' + site.address + '\n' : ''}${profiles.map(([k, v]) => `- ${label[k] || k}: ${v}`).join('\n')}

## Services

${practices.map((p) => `- [${p.title}](${u('/services/' + p.id)}): ${keywordMap['/services/' + p.id].desc}`).join('\n')}
- [Full service catalogue](${u('/services')}): all services, searchable

## Solutions

${solutions.map((s) => `- [${s.title}](${u('/solutions')}#${s.id}): ${s.answer}`).join('\n')}

## Industries

${industries.map((i) => `- [${i.title}](${u('/industries')}#${i.id}): ${i.summary}`).join('\n')}

## Company

- [About](${u('/company')}): mission, principles and delivery standards
- [How we work](${u('/approach')}): delivery process, engagement and pricing models, technology stack
- [Careers](${u('/careers')}): open tracks, internship and graduate programmes
- [FAQs](${u('/faqs')}): common questions about pricing, ownership and support
- [Blog](${u('/blog')}): guides on planning, pricing and building business software
- [Contact](${u('/contact')}): start a project or ask a question

## Blog articles

${posts.map((x) => `- [${x.title}](${u('/blog/' + x.slug)}): ${x.desc}`).join('\n')}

## Optional

- [Full site content as one file](${u('/llms-full.txt')})
- [Sitemap](${u('/sitemap.xml')})
`;
}

export function llmsFullTxt(siteUrl) {
  return `# ${site.name}: full website content

> ${site.description}

${sections.map((s) => `## ${s.title}\n\nPage: ${siteUrl}${s.url}\n\n${s.text}`).join('\n\n')}
`;
}
