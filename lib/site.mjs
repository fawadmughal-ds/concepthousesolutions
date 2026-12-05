// Page templates for Concept House Solutions.
// Every page is rendered to HTML on the server; app/ routes look pages up in `pages`.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as d from './data.mjs';
import { keywordMap } from './keywords.mjs';
import { posts } from './blog.mjs';

const here = join(process.cwd(), 'lib');
const { site, practices, solutions, industries } = d;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pUrl = (p) => `service-${p.id}.html`;
const byLevel = (lv) => practices.find((p) => p.level === lv);
const totalServices = practices.reduce((n, p) => n + p.services.length, 0);
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------- shared pieces ---------- */

const logo = `<img class="logo-mark" src="assets/logo-mark.webp" alt="" width="200" height="126">`;

const indIcon = { 'banking-fintech': 'banking-fintech', 'healthcare': 'healthcare', 'education': 'education', 'retail-ecommerce': 'retail-ecommerce', 'manufacturing': 'manufacturing', 'logistics': 'logistics', 'real-estate': 'real-estate', 'government': 'government', 'telecom': 'telecom', 'hospitality-travel': 'hospitality', 'professional-services': 'professional-services', 'energy-utilities': 'energy', 'startups-saas': 'startups' };
const chevron = '<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const postUrl = (post) => `blog-${post.slug}.html`;
const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// One dropdown in the header: a button, a panel of links and an optional "see all" link
function menu({ id, label, on, cls = '', items, all }) {
  return `<div class="has-mega">
        <button class="nav-link mega-btn${on ? ' is-current' : ''}" aria-expanded="false" aria-controls="${id}">${label} ${chevron}</button>
        <div id="${id}" class="mega ${cls}">
          <ul>
            ${items.join('\n            ')}
          </ul>
          ${all ? `<a class="mega-all" href="${all[0]}">${all[1]}</a>` : ''}
        </div>
      </div>`;
}

function header(current) {
  const link = (href, label) => `<a class="nav-link${current === href ? ' is-current' : ''}" href="${href}">${label}</a>`;
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="index.html" aria-label="${esc(site.name)} home">${logo}<span><b>Concept House</b><i>Solutions</i></span></a>
    <button class="menu-btn" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span class="sr">Menu</span></button>
    <nav id="site-nav" class="site-nav" aria-label="Main">
      ${menu({
        id: 'mega-services', label: 'Services', on: current === 'services',
        items: [...practices].reverse().map((p) => `<li><a href="${pUrl(p)}"><img class="lv" src="assets/img/practice-icon-${p.id}.webp" alt="" width="360" height="360" loading="lazy"><span><b>${esc(p.title)}</b><small>${esc(p.code)} · ${p.services.length} services</small></span></a></li>`),
        all: ['services.html', `Browse all ${totalServices} services →`],
      })}
      ${menu({
        id: 'mega-solutions', label: 'Solutions', on: current === 'solutions.html', cls: 'mid',
        items: solutions.map((x) => `<li><a href="solutions.html#${x.id}"><img class="lv" src="assets/img/solution-${x.id}.webp" alt="" width="480" height="480" loading="lazy"><span><b>${esc(x.title)}</b><small>${esc(x.problem)}</small></span></a></li>`),
        all: ['solutions.html', `See all ${solutions.length} solutions →`],
      })}
      ${menu({
        id: 'mega-industries', label: 'Industries', on: current === 'industries.html', cls: 'mid three',
        items: industries.map((x) => `<li><a href="industries.html#${x.id}"><img class="lv" src="assets/img/industry-${indIcon[x.id]}.webp" alt="" width="360" height="360" loading="lazy"><span><b>${esc(x.title)}</b></span></a></li>`),
        all: ['industries.html', `See all ${industries.length} industries →`],
      })}
      ${link('approach.html', 'Approach')}
      ${menu({
        id: 'mega-company', label: 'Company', on: current === 'company.html', cls: 'slim',
        items: [
          `<li><a href="company.html"><span><b>About</b><small>Who we are and what we believe</small></span></a></li>`,
          `<li><a href="blog.html"><span><b>Blog</b><small>Guides on building and buying software</small></span></a></li>`,
          `<li><a href="faqs.html"><span><b>FAQs</b><small>Common questions, answered</small></span></a></li>`,
        ],
      })}
      ${link('careers.html', 'Careers')}
      <a class="btn btn-accent nav-cta" href="contact.html">Start a project</a>
    </nav>
  </div>
</header>`;
}

function footer(sheet) {
  const social = Object.entries(site.social).filter(([, v]) => v);
  const socialLabel = { google: 'Google Business Profile', linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram', github: 'GitHub' };
  return `<footer class="site-footer">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <a class="brand" href="index.html">${logo}<span><b>Concept House</b><i>Solutions</i></span></a>
      <p>${esc(site.tagline)}</p>
      <p><a href="mailto:${site.email}">${site.email}</a>${site.phone ? `<br><a href="tel:${site.phone.replace(/\s/g, '')}">${esc(site.phone)}</a>` : ''}${site.address ? `<br>${esc(site.address)}` : ''}</p>
      ${social.length ? `<p class="social">${social.map(([k, v]) => `<a href="${esc(v)}" rel="noopener me" target="_blank">${socialLabel[k] || k}</a>`).join(' · ')}</p>` : ''}
    </div>
    <div><h2>Services</h2><ul>${practices.map((p) => `<li><a href="${pUrl(p)}">${esc(p.title)}</a></li>`).join('')}</ul></div>
    <div><h2>Explore</h2><ul>
      <li><a href="services.html">Service catalogue</a></li>
      <li><a href="solutions.html">Solutions</a></li>
      <li><a href="industries.html">Industries</a></li>
      <li><a href="approach.html">How we work</a></li>
      <li><a href="approach.html#engagement">Engagement models</a></li>
      <li><a href="approach.html#technology">Technology</a></li>
    </ul></div>
    <div><h2>Company</h2><ul>
      <li><a href="company.html">About us</a></li>
      <li><a href="careers.html">Careers</a></li>
      <li><a href="careers.html#programmes">Programmes</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li><a href="blog.html">Blog</a></li>
      <li><a href="faqs.html">FAQs</a></li>
    </ul></div>
  </div>
  <div class="wrap foot-bottom"><p>© ${site.year} ${esc(site.name)}. All rights reserved.</p><p>${practices.length} practices · ${totalServices} services · one accountable team</p></div>
</footer>`;
}

// Old static file names -> clean routes
export const routeOf = (file) => {
  const name = file.replace(/\.html$/, '');
  if (name === 'index') return '/';
  if (name.startsWith('service-')) return '/services/' + name.slice(8);
  if (name.startsWith('blog-')) return '/blog/' + name.slice(5);
  return '/' + name;
};
const links = (html) => html
  .replace(/(href="|&quot;href&quot;:&quot;)([a-z0-9-]+)\.html/g, (_, pre, name) => pre + routeOf(name))
  .replace(/(src|href)="assets\//g, '$1="/assets/');

export const pages = {};
function page({ file, title, desc, sheet, current, body }) {
  const route = routeOf(file);
  pages[route] = { route, title, desc, header: links(header(current)), body: links(body), footer: links(footer(sheet)) };
}

const art = (name, alt, w, h, cls = '') => `<figure class="hero-art${cls ? ' ' + cls : ''}"><img src="assets/img/${name}.webp" alt="${esc(alt)}" width="${w}" height="${h}" fetchpriority="high"></figure>`;

const head = (tag, h, lede = '', level = 'h2') =>
  `<header class="sheet-head" data-reveal><p class="tag">${esc(tag)}</p><${level}>${h}</${level}>${lede ? `<p class="lede">${lede}</p>` : ''}</header>`;

const levelChips = (levels) =>
  `<ul class="chips">${levels.map((lv) => { const p = byLevel(lv); return `<li><a href="${pUrl(p)}"><span>${lv}</span>${esc(p.code)}</a></li>`; }).join('')}</ul>`;

const cta = (h = 'Have a building in mind?', text = 'Tell us what you need. We reply with questions first, then a plan.') => `<section class="section cta blueprint">
  <div class="wrap cta-in" data-reveal>
    <div><p class="tag">Next step</p><h2>${h}</h2><p class="lede">${text}</p></div>
    <div class="cta-actions"><a class="btn btn-accent" href="contact.html">Start a project</a><a class="btn btn-ghost" href="services.html">Browse services</a></div>
  </div>
</section>`;

/* Isometric stack: eight practices as layers of one structure. */
function stack(currentId = '') {
  const cx = 200, w = 150, h = 44, t = 13, gap = 30, base = 262;
  const slabs = practices.map((p, i) => {
    const y = base - i * gap;
    return `<a href="${pUrl(p)}" class="slab${p.id === currentId ? ' is-active' : ''}" data-level="${p.level}" aria-label="Layer ${p.level}: ${esc(p.title)}"><path class="s-l" d="M${cx - w} ${y + h}l${w} ${h}v${t}l${-w} ${-h}z"/><path class="s-r" d="M${cx + w} ${y + h}l${-w} ${h}v${t}l${w} ${-h}z"/><path class="s-t" d="M${cx} ${y}l${w} ${h}l${-w} ${h}l${-w} ${-h}z"/><text x="${cx + w + 14}" y="${y + h + 9}">${p.level}</text></a>`;
  }).join('');
  return `<svg class="iso" viewBox="0 0 400 380" role="group" aria-label="The eight practices drawn as layers of one stack"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d68ad"/><stop offset="0.55" stop-color="#9a88c2"/><stop offset="1" stop-color="#a8ecb9"/></linearGradient></defs>${slabs}</svg>`;
}

const orbitRings = [
  ['AWS', 'Azure', 'Kubernetes', 'Docker'],
  ['React', 'Node.js', 'Python', '.NET', 'Flutter', 'Next.js'],
  ['Claude API', 'PyTorch', 'Snowflake', 'Power BI', 'Terraform', 'PostgreSQL', 'Odoo', 'Figma'],
];
const logoData = 'data:image/png;base64,' + readFileSync(join(here, 'logo-sample.png')).toString('base64');
const morphStates = [
  { label: site.name, href: 'company.html' },
  ...['data-ai', 'software-engineering', 'cloud-infrastructure', 'cybersecurity'].map((id) => {
    const pr = practices.find((x) => x.id === id);
    return { label: pr.title, href: pUrl(pr) };
  }),
];
const tickerItems = [...new Set(practices.flatMap((p) => p.tech))];

/* ---------- pages ---------- */

// Home
page({
  file: 'index.html',
  title: `${site.name} | Enterprise Software House`,
  desc: site.description,
  sheet: 'A-00 Home',
  current: 'home',
  body: `<section class="hero">
  <div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
  <canvas class="net" aria-hidden="true"></canvas>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="tag">Enterprise software house${site.country ? ` in ${esc(site.country)}` : ''}</p>
      <h1>We turn concepts into <em>enterprise software.</em></h1>
      <p class="lede">Eight practices, one accountable team. Cloud, security, engineering, business systems, AI, design, growth and ongoing support, built to work together.</p>
      <div class="hero-actions"><a class="btn btn-accent" href="contact.html">Start a project</a><a class="btn btn-ghost" href="services.html">Explore our services</a></div>
      <ul class="pills">${practices.map((p) => `<li><a href="${pUrl(p)}">${esc(p.title)}</a></li>`).join('')}</ul>
    </div>
    <div class="morph" data-logo="${logoData}" data-states="${esc(JSON.stringify(morphStates))}">
      <span class="rings" aria-hidden="true"><i></i><i></i><i></i></span>
      <canvas aria-hidden="true"></canvas>
      <div class="logo3d-scene"><div class="logo3d"><img class="front" src="assets/logo-3d.webp" fetchpriority="high" alt="${esc(site.name)} logo" width="1229" height="794"><span class="sheen" aria-hidden="true"></span></div><span class="floor" aria-hidden="true"></span></div>
      <a class="morph-cap" href="company.html"><i></i><span>${esc(site.name)}</span></a>
      <span class="morph-dots" aria-hidden="true">${'<i></i>'.repeat(morphStates.length)}</span>
    </div>
  </div>
  <div class="wrap hero-facts">
    <dl class="facts">
      <div><dt>${practices.length}</dt><dd>practices</dd></div>
      <div><dt>${totalServices}</dt><dd>services</dd></div>
      <div><dt>${solutions.length}</dt><dd>solutions</dd></div>
      <div><dt>${industries.length}</dt><dd>industries</dd></div>
    </dl>
    <a class="scroll-cue" href="#levels">Explore what we do ↓</a>
  </div>
</section>

<div class="ticker" aria-hidden="true"><ul>${[...tickerItems, ...tickerItems].map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>

<section class="section" id="levels">
  <div class="wrap">
    ${head('01 / Our practices', 'One technology partner. <em>Eight connected layers.</em>', 'Each practice builds on the one beneath it. Take a single layer, or commission the whole stack.')}
    <div class="explorer" data-reveal>
      <div class="ex-tabs" role="tablist" aria-label="Practices">
        ${practices.map((p, i) => `<button role="tab" id="tab-${p.level}" aria-controls="panel-${p.level}" aria-selected="${i === 0}" data-level="${p.level}" class="${i === 0 ? 'is-active' : ''}"><span class="lv">${p.level}</span><span><b>${esc(p.title)}</b><small>${p.services.length} services</small></span><i aria-hidden="true">↗</i></button>`).join('\n        ')}
      </div>
      <div class="ex-view">
        <div class="ex-visual">${stack(practices[0].id)}</div>
        ${practices.map((p, i) => `<div class="ex-panel${i === 0 ? ' is-active' : ''}" role="tabpanel" id="panel-${p.level}" aria-labelledby="tab-${p.level}">
          <p class="code">Layer ${p.level} · ${esc(p.code)}</p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.intro)}</p>
          <ul class="tags">${p.services.slice(0, 6).map((s) => `<li>${esc(s[0])}</li>`).join('')}<li class="more">+${p.services.length - 6} more</li></ul>
          <a class="link" href="${pUrl(p)}">View ${esc(p.title)} →</a>
        </div>`).join('\n        ')}
      </div>
    </div>
    <p class="after" data-reveal><a class="link" href="services.html">Search the full catalogue of ${totalServices} services →</a></p>
  </div>
</section>

<section class="section alt" id="solutions">
  <div class="wrap">
    ${head('02 / Solutions', 'Purpose-built for <em>real business problems.</em>', 'Most problems cross more than one practice. These packages join the practices needed to solve one business problem end to end.')}
    <div class="grid g4">
      ${solutions.map((s) => `<article class="card" data-reveal><h3><a href="solutions.html#${s.id}">${esc(s.title)}</a></h3><p>${esc(s.problem)}</p>${levelChips(s.levels)}</article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section" id="industries">
  <div class="wrap">
    ${head('03 / Industries', 'The same structure, <em>fitted to your sector.</em>', 'The layers stay the same. What changes is the regulation, the vocabulary and the systems already on site.')}
    <ul class="ind-grid">
      ${industries.map((i, n) => `<li data-reveal><a href="industries.html#${i.id}"><img src="assets/img/industry-${indIcon[i.id]}.webp" alt="" width="360" height="360" loading="lazy"><span>${String(n + 1).padStart(2, '0')}</span><b>${esc(i.title)}</b><small>${esc(i.summary)}</small></a></li>`).join('\n      ')}
      <li class="ind-more" data-reveal><a href="contact.html"><span>+</span><b>Your sector not listed?</b><small>The eight layers apply to any organisation that runs on software. Tell us about yours →</small></a></li>
    </ul>
  </div>
</section>

<section class="section blueprint" id="process">
  <div class="wrap">
    ${head('04 / How we build', 'Six stages, <em>from survey to upkeep.</em>', 'Whichever practice or solution you choose, it is delivered the same way.')}
    <ol class="steps">
      ${d.process.map((s, n) => `<li data-reveal><span class="num">${n + 1}</span><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p><p class="out">${esc(s.output)}</p></li>`).join('\n      ')}
    </ol>
    <p class="after" data-reveal><a class="link" href="approach.html">Read the full approach, engagement models and standards →</a></p>
  </div>
</section>

<section class="section alt" id="engagement">
  <div class="wrap two-col">
    <div>
      ${head('05 / Working together', 'Choose how the <em>contract is drawn.</em>', 'Six engagement models, matched to how defined the work is and how long it runs.')}
      <ul class="models">
        ${d.engagement.map((e) => `<li data-reveal><b>${esc(e.title)}</b><span>${esc(e.fit)}</span></li>`).join('\n        ')}
      </ul>
      <p class="after"><a class="link" href="approach.html#engagement">Compare engagement models →</a></p>
    </div>
    <div>
      <header class="sheet-head" data-reveal><p class="tag">Materials</p><h2>What we <em>build with.</em></h2><p class="lede">Proven, widely supported technology, chosen per project rather than by habit.</p></header>
      <div class="orbit" data-reveal role="img" aria-label="Technologies we work with, including ${orbitRings.flat().join(', ')}">
        <span class="core">${logo}</span>
        ${orbitRings.map((items, r) => `<ul class="ring r${r + 1}" aria-hidden="true">${items.map((t, i) => `<li style="--a:${(360 / items.length) * i + [45, 0, 22.5][r]}deg"><span>${esc(t)}</span></li>`).join('')}</ul>`).join('\n        ')}
      </div>
      <p class="after center"><a class="link" href="approach.html#technology">See the full technology stack →</a></p>
    </div>
  </div>
</section>

<section class="section" id="faq">
  <div class="wrap narrow">
    ${head('06 / Before you ask', 'Questions clients ask <em>before the survey.</em>')}
    <div class="faq" data-reveal>
      ${d.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>

${cta()}`,
});

// Service catalogue
page({
  file: 'services.html',
  title: `Services | ${site.name}`,
  desc: `All ${totalServices} services across ${practices.length} practices, searchable in one catalogue.`,
  sheet: 'A-01 Services',
  current: 'services',
  body: `<section class="page-hero">
  <div class="wrap">
    <p class="tag">Service catalogue</p>
    <h1>${totalServices} services across <em>eight layers.</em></h1>
    <p class="lede">Search by name or filter by layer. Every service links to the practice that delivers it.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="catalog-tools" data-reveal>
      <label class="search"><span class="sr">Search services</span><input type="search" id="svc-search" placeholder="Search services, e.g. ERP, Kubernetes, SEO" autocomplete="off"></label>
      <div class="filters" role="group" aria-label="Filter by layer">
        <button class="is-on" data-filter="all">All</button>
        ${practices.map((p) => `<button data-filter="${p.level}"><span>${p.level}</span> ${esc(p.code)}</button>`).join('')}
      </div>
      <p class="count" aria-live="polite"><b id="svc-count">${totalServices}</b> of ${totalServices} services</p>
    </div>
    ${practices.map((p) => `<section class="cat-group" data-level="${p.level}">
      <header><span class="lv">${p.level}</span><div><p class="code">${esc(p.code)}</p><h2><a href="${pUrl(p)}">${esc(p.title)}</a></h2></div><a class="link" href="${pUrl(p)}">Practice overview →</a></header>
      <ul class="svc-list">
        ${p.services.map(([n, t], i) => `<li data-text="${esc((n + ' ' + t + ' ' + p.title).toLowerCase())}"><a href="${pUrl(p)}#${slug(n)}"><span class="num">${p.level}.${String(i + 1).padStart(2, '0')}</span><b>${esc(n)}</b><small>${esc(t)}</small></a></li>`).join('\n        ')}
      </ul>
    </section>`).join('\n    ')}
    <p class="empty" id="svc-empty" hidden>No service matches that search. <a class="link" href="contact.html">Tell us what you need</a> and we will point you to the right practice.</p>
  </div>
</section>
${cta('Not sure which level you need?', 'Describe the problem. We will tell you which services apply, and which do not.')}`,
});

// Practice pages
practices.forEach((p, idx) => {
  const below = practices[idx - 1], above = practices[idx + 1];
  const related = solutions.filter((s) => s.levels.includes(p.level));
  page({
    file: pUrl(p),
    title: `${p.title} | ${site.name}`,
    desc: p.intro,
    sheet: `L-${p.level} ${p.code}`,
    current: 'services',
    body: `<section class="page-hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="crumbs"><a href="services.html">Services</a> / Layer ${p.level}</p>
      <p class="tag">Layer ${p.level} · ${esc(p.code)}</p>
      <h1>${esc(p.title)}</h1>
      <p class="lede"><em>${esc(p.tagline)}</em> ${esc(p.intro)}</p>
      <div class="hero-actions"><a class="btn btn-accent" href="contact.html?interest=${p.id}">Discuss this layer</a><a class="btn btn-ghost" href="#services">${p.services.length} services</a></div>
    </div>
    ${art(`practice-${p.id}`, `${p.title} illustration`, 1200, 896)}
  </div>
</section>
<section class="section" id="services">
  <div class="wrap">
    ${head(`Layer ${p.level} · Services`, `${esc(keywordMap['/services/' + p.id].h2)} <em>we deliver.</em>`)}
    <div class="grid g3">
      ${p.services.map(([n, t], i) => `<article class="card svc" id="${slug(n)}" data-reveal><span class="num">${p.level}.${String(i + 1).padStart(2, '0')}</span><h3>${esc(n)}</h3><p>${esc(t)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section alt">
  <div class="wrap two-col">
    <div>
      ${head('Outcomes', 'What you are <em>left with.</em>')}
      <ul class="ticks" data-reveal>${p.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
    </div>
    <div>
      ${head('Materials', 'What we <em>build with.</em>')}
      <ul class="tags" data-reveal>${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${head('Connections', 'How this layer <em>joins the others.</em>')}
    <div class="grid g2 joins">
      ${below ? `<a class="card join" href="${pUrl(below)}" data-reveal><span class="tag">Stands on · Layer ${below.level}</span><h3>${esc(below.title)}</h3><p>${esc(below.tagline)}</p></a>` : `<div class="card join is-end" data-reveal><span class="tag">Ground</span><h3>This is the foundation</h3><p>Every other level stands on this one.</p></div>`}
      ${above ? `<a class="card join" href="${pUrl(above)}" data-reveal><span class="tag">Supports · Layer ${above.level}</span><h3>${esc(above.title)}</h3><p>${esc(above.tagline)}</p></a>` : `<div class="card join is-end" data-reveal><span class="tag">Roof</span><h3>This level covers the whole building</h3><p>It advises on, staffs and maintains every level below.</p></div>`}
    </div>
    ${related.length ? `<h3 class="sub" data-reveal>Solutions that use this layer</h3>
    <div class="grid g3">${related.map((s) => `<article class="card" data-reveal><h3><a href="solutions.html#${s.id}">${esc(s.title)}</a></h3><p>${esc(s.answer)}</p>${levelChips(s.levels)}</article>`).join('')}</div>` : ''}
  </div>
</section>
${cta(`Need help with ${esc(p.title)}?`, 'Tell us where you are today. We will scope the first step.')}`,
  });
});

// Solutions
page({
  file: 'solutions.html',
  title: `Solutions | ${site.name}`,
  desc: 'Packaged solutions that combine several practices to solve one business problem end to end.',
  sheet: 'A-02 Solutions',
  current: 'solutions.html',
  body: `<section class="page-hero"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="tag">Business software solutions</p>
      <h1>One problem, <em>several practices, one team.</em></h1>
      <p class="lede">Each of our business software solutions is a ready-drawn plan. It names the problem, the answer and the practices it brings together.</p>
    </div>
    ${art('solutions', 'Stacked layers joined by one ribbon, representing practices combined into a solution', 1376, 768, 'wide')}
  </div></section>
<section class="section"><div class="wrap sol-list">
  ${solutions.map((s) => `<article class="sol" id="${s.id}" data-reveal>
    <img class="sol-icon" src="assets/img/solution-${s.id}.webp" alt="${esc(s.title)} solution icon" width="480" height="480" loading="lazy">
    <div class="sol-main"><h2>${esc(s.title)}</h2>
      <dl><div><dt>The problem</dt><dd>${esc(s.problem)}</dd></div><div><dt>The answer</dt><dd>${esc(s.answer)}</dd></div></dl>
    </div>
    <div class="sol-side"><h3>Included</h3><ul class="ticks">${s.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul><h3>Layers combined</h3>${levelChips(s.levels)}
      <a class="link" href="contact.html?interest=${s.id}">Discuss this solution →</a></div>
  </article>`).join('\n  ')}
</div></section>
${cta('Need a plan that is not on this sheet?', 'Most projects are a custom combination of levels. Tell us the problem and we will draw it.')}`,
});

// Industries
page({
  file: 'industries.html',
  title: `Industries | ${site.name}`,
  desc: `Software, systems and AI for ${industries.length} industries, from banking and healthcare to manufacturing and startups.`,
  sheet: 'A-03 Industries',
  current: 'industries.html',
  body: `<section class="page-hero"><div class="wrap">
    <p class="tag">Industry software solutions</p>
    <h1>Built for the <em>ground you stand on.</em></h1>
    <p class="lede">${industries.length} sectors, each with its own regulation, vocabulary and existing systems. Here is what we typically build in each, and the solutions that fit.</p>
  </div></section>
<section class="section"><div class="wrap">
  <div class="grid g3">
  ${industries.map((i, n) => `<article class="card ind" id="${i.id}" data-reveal>
    <img class="ind-icon" src="assets/img/industry-${indIcon[i.id]}.webp" alt="${esc(i.title)} icon" width="360" height="360" loading="lazy">
    <span class="num">I-${String(n + 1).padStart(2, '0')}</span><h2>${esc(i.title)}</h2><p>${esc(i.summary)}</p>
    <ul class="ticks">${i.builds.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    <p class="fits">Fits with ${i.solutions.map((sid) => { const s = solutions.find((x) => x.id === sid); return `<a class="link" href="solutions.html#${s.id}">${esc(s.title)}</a>`; }).join(' and ')}</p>
  </article>`).join('\n  ')}
  </div>
</div></section>
${cta('Sector not listed?', 'The eight layers apply to any organisation that runs on software. Tell us about yours.')}`,
});

// Approach
page({
  file: 'approach.html',
  title: `How We Work | ${site.name}`,
  desc: 'Our six-stage delivery process, six engagement models, delivery standards and technology stack.',
  sheet: 'A-04 Approach',
  current: 'approach.html',
  body: `<section class="page-hero"><div class="wrap">
    <p class="tag">Our software development process</p>
    <h1>No building starts <em>without a drawing.</em></h1>
    <p class="lede">The same six stages apply to a single service and to a full programme. Each stage ends with something you can review and approve.</p>
  </div></section>
<section class="section" id="process"><div class="wrap">
  ${head('Process', 'Six stages, <em>each with a deliverable.</em>')}
  <ol class="timeline">
    ${d.process.map((s, n) => `<li data-reveal><span class="num">${n + 1}</span><div><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div><p class="out"><span>You receive</span>${esc(s.output)}</p></li>`).join('\n    ')}
  </ol>
</div></section>
<section class="section alt" id="engagement"><div class="wrap">
  ${head('Engagement models', 'Six ways to <em>work with us.</em>', 'The right model depends on how defined the work is, how long it runs and how much of it you want to manage yourself.')}
  <div class="grid g3">
    ${d.engagement.map((e, n) => `<article class="card" data-reveal><span class="num">E-${String(n + 1).padStart(2, '0')}</span><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p><p class="fits"><b>Best for:</b> ${esc(e.fit)}</p></article>`).join('\n    ')}
  </div>
</div></section>
<section class="section" id="standards"><div class="wrap">
  ${head('Standards', 'The building code <em>we work to.</em>')}
  <div class="grid g4">
    ${d.standards.map(([t, x]) => `<article class="card" data-reveal><h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('\n    ')}
  </div>
</div></section>
<section class="section blueprint" id="technology"><div class="wrap">
  ${head('Technology', 'Materials, <em>layer by layer.</em>', 'Chosen per project for fit, community support and long-term maintainability.')}
  <dl class="stack wide" data-reveal>
    ${d.techStack.map(([g, items]) => `<div><dt>${g}</dt><dd><ul class="tags">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></dd></div>`).join('\n    ')}
  </dl>
  <p class="after" data-reveal>Each practice page lists the tools used on that level. <a class="link" href="services.html">Browse the practices →</a></p>
</div></section>
${cta('Ready for the survey stage?', 'It starts with a conversation and ends with an agreed scope.')}`,
});

// Company
page({
  file: 'company.html',
  title: `Company | ${site.name}`,
  desc: `About ${site.name}: what we believe, how we work and who we work with.`,
  sheet: 'A-05 Company',
  current: 'company.html',
  body: `<section class="page-hero"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="tag">Company</p>
      <h1>A software house, <em>in the literal sense.</em></h1>
      <p class="lede">We are called Concept House because that is the work: taking a concept and building the complete house around it, level by layer, until a business can live in it.</p>
    </div>
    ${art('company', 'A software team working together at a long desk in a bright office', 1376, 768, 'wide')}
  </div></section>
<section class="section"><div class="wrap two-col">
  <div>
    ${head('Why a house', 'Technology fails at <em>the joints.</em>')}
    <div class="prose" data-reveal>
      <p>Most technology problems are not inside one system. They sit in the gaps between systems: the app that cannot reach the ERP, the dashboard nobody trusts, the cloud bill nobody owns, the launch with no support plan.</p>
      <p>A house is designed as a whole. The foundation is sized for the floors above it, the wiring is planned before the walls close, and somebody is responsible for upkeep after the keys are handed over. We build software the same way.</p>
      <p>That is why our services are arranged as eight layers of one structure, and why one team is accountable for all of them.</p>
    </div>
  </div>
  <div class="mv">
    <article class="card" data-reveal><span class="tag">Mission</span><p>To design, build and maintain dependable software for organisations, with one team accountable from concept to upkeep.</p></article>
    <article class="card" data-reveal><span class="tag">Vision</span><p>To be the technology partner an organisation keeps for the whole life of its systems, not just for one project.</p></article>
    <article class="card" data-reveal><span class="tag">Scope</span><p>${practices.length} practices · ${totalServices} services · ${solutions.length} solutions · ${industries.length} industries</p></article>
  </div>
</div></section>
<section class="section alt"><div class="wrap">
  ${head('Principles', 'Six commitments <em>on every project.</em>')}
  <div class="grid g3">
    ${d.principles.map(([t, x], n) => `<article class="card" data-reveal><span class="num">P-${String(n + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></article>`).join('\n    ')}
  </div>
</div></section>
<section class="section"><div class="wrap">
  ${head('The structure', 'Eight practices, <em>one building.</em>')}
  <div class="two-col">
    <div class="stack-wrap" data-reveal>${stack()}</div>
    <div>
      <ul class="who" data-reveal>
        <li><b>Startups</b><span>turning an idea into a first product.</span></li>
        <li><b>Growing companies</b><span>replacing spreadsheets and disconnected tools with real systems.</span></li>
        <li><b>Enterprises</b><span>modernising legacy platforms and adding AI and data capability.</span></li>
        <li><b>Public institutions</b><span>delivering secure, accessible digital services.</span></li>
      </ul>
      <p class="after"><a class="link" href="approach.html">See how we work →</a> &nbsp; <a class="link" href="careers.html">Join the team →</a></p>
    </div>
  </div>
</div></section>
${cta()}`,
});

// Careers
page({
  file: 'careers.html',
  title: `Careers | ${site.name}`,
  desc: `Careers, internships and graduate programmes at ${site.name}.`,
  sheet: 'A-06 Careers',
  current: 'careers.html',
  body: `<section class="page-hero"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="tag">Software jobs and internships${site.country ? ` in ${esc(site.country)}` : ''}</p>
      <h1>Help us build <em>the next level.</em></h1>
      <p class="lede">We hire across all eight practices, and run programmes for students, graduates, experienced professionals and partners.</p>
      <div class="hero-actions"><a class="btn btn-accent" href="#apply">Apply now</a><a class="btn btn-ghost" href="#programmes">View programmes</a></div>
    </div>
    ${art('careers', 'Two software engineers pair-programming at one monitor', 1376, 768, 'wide')}
  </div></section>
<section class="section" id="programmes"><div class="wrap">
  ${head('Programmes', 'Four ways <em>through the door.</em>')}
  <figure class="banner" data-reveal><img src="assets/img/careers-programmes.webp" alt="A mentor explaining a diagram on a glass board to three interns" width="1376" height="768" loading="lazy"></figure>
  <div class="grid g4">
    ${d.programmes.map((p, n) => `<article class="card" data-reveal><span class="num">C-${String(n + 1).padStart(2, '0')}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="fits"><b>For:</b> ${esc(p.who)}</p></article>`).join('\n    ')}
  </div>
</div></section>
<section class="section alt"><div class="wrap two-col">
  <div>
    ${head('Tracks', 'Where you could <em>work.</em>')}
    <ul class="tags" data-reveal>${d.careerTracks.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  </div>
  <div>
    ${head('Hiring process', 'Four steps, <em>no surprises.</em>')}
    <ol class="mini-steps" data-reveal>${d.hiring.map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join('')}</ol>
  </div>
</div></section>
<section class="section" id="apply"><div class="wrap narrow">
  ${head('Apply', 'Send us <em>your profile.</em>', 'Your application goes straight to our hiring team. Add a link to your CV or portfolio, and we reply by email.')}
  <form class="form" data-mailto="${site.careersEmail}" data-subject="Application" data-form="application" data-reveal>
    <div class="row"><label>Full name<input name="Name" required autocomplete="name"></label><label>Email<input type="email" name="Email" required autocomplete="email"></label></div>
    <div class="row"><label>Applying for<select name="Programme">${d.programmes.map((p) => `<option>${esc(p.title)}</option>`).join('')}<option>Open role</option></select></label>
    <label>Track<select name="Track">${d.careerTracks.map((t) => `<option>${esc(t)}</option>`).join('')}</select></label></div>
    <label>Portfolio, LinkedIn or GitHub link<input name="Link" type="url" placeholder="https://"></label>
    <label>About you<textarea name="About" rows="5" required></textarea></label>
    <button class="btn btn-accent" type="submit">Send application</button>
  </form>
</div></section>`,
});

// Contact
page({
  file: 'contact.html',
  title: `Contact | ${site.name}`,
  desc: `Start a project with ${site.name}. Tell us what you need and we will reply with a plan.`,
  sheet: 'A-07 Contact',
  current: 'contact.html',
  body: `<section class="page-hero"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="tag">Contact us</p>
      <h1>Start with <em>the survey.</em></h1>
      <p class="lede">Whether you want to hire software developers or hand over a whole project, tell us what you are trying to build or fix. We reply with questions, then a proposed scope for the first stage.</p>
    </div>
    ${art('contact', 'Speech bubble with a ribbon, representing a message being sent', 1200, 896)}
  </div></section>
<section class="section"><div class="wrap two-col contact">
  <div>
    ${head('Project brief', 'Tell us about <em>the concept.</em>', 'Your brief goes straight to our team, and we reply by email with questions and a proposed first step.')}
    <form class="form" data-mailto="${site.email}" data-subject="Project enquiry" data-form="enquiry" data-reveal>
      <div class="row"><label>Full name<input name="Name" required autocomplete="name"></label><label>Company<input name="Company" autocomplete="organization"></label></div>
      <div class="row"><label>Email<input type="email" name="Email" required autocomplete="email"></label><label>Phone<input type="tel" name="Phone" autocomplete="tel"></label></div>
      <div class="row"><label>I am interested in<select name="Interest" id="interest"><option value="">Not sure yet</option>
        <optgroup label="Practices">${practices.map((p) => `<option value="${p.id}">${p.level} · ${esc(p.title)}</option>`).join('')}</optgroup>
        <optgroup label="Solutions">${solutions.map((s) => `<option value="${s.id}">${esc(s.title)}</option>`).join('')}</optgroup></select></label>
      <label>Engagement model<select name="Engagement"><option>Not sure yet</option>${d.engagement.map((e) => `<option>${esc(e.title)}</option>`).join('')}</select></label></div>
      <label>Timeline<select name="Timeline"><option>Flexible</option><option>Within 1 month</option><option>1–3 months</option><option>3–6 months</option><option>6+ months</option></select></label>
      <label>What do you need?<textarea name="Brief" rows="6" required placeholder="The problem, who it affects and what you have today."></textarea></label>
      <button class="btn btn-accent" type="submit">Send enquiry</button>
    </form>
  </div>
  <aside>
    <div class="card" data-reveal><span class="tag">Direct</span><h3>Email</h3><p><a class="link" href="mailto:${site.email}">${site.email}</a></p>
      ${site.phone ? `<h3>Phone</h3><p><a class="link" href="tel:${site.phone.replace(/\s/g, '')}">${esc(site.phone)}</a></p>` : ''}
      ${site.whatsapp ? `<h3>WhatsApp</h3><p><a class="link" href="https://wa.me/${site.whatsapp.replace(/\D/g, '')}">${esc(site.whatsapp)}</a></p>` : ''}
      ${site.address ? `<h3>Office</h3><p>${esc(site.address)}</p>` : ''}
      ${site.hours ? `<h3>Hours</h3><p>${esc(site.hours)}</p>` : ''}
    </div>
    <div class="card" data-reveal><span class="tag">Other routes</span>
      <ul class="routes"><li><a class="link" href="careers.html#apply">Careers and internships →</a></li><li><a class="link" href="careers.html#programmes">Partner and referral programme →</a></li><li><a class="link" href="services.html">Find a service first →</a></li></ul>
    </div>
    <div class="card" data-reveal><span class="tag">What happens next</span>
      <ol class="mini-steps"><li><b>Reply</b><span>We answer with clarifying questions.</span></li><li><b>Call</b><span>A short conversation to understand the site.</span></li><li><b>Survey proposal</b><span>Scope, cost and timeline for the first stage.</span></li></ol>
    </div>
  </aside>
</div></section>
<section class="section alt" id="faq"><div class="wrap narrow">
  ${head('FAQs', 'Before you <em>write to us.</em>')}
  <div class="faq" data-reveal>${d.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>`,
});

// FAQs
page({
  file: 'faqs.html',
  title: `FAQs | ${site.name}`,
  desc: `Answers to common questions about working with ${site.name}: who we work with, pricing, code ownership, timelines and support.`,
  sheet: 'Q-01',
  current: 'company.html',
  body: `<section class="page-hero"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="tag">Software development FAQs</p>
      <h1>Questions, <em>answered plainly.</em></h1>
      <p class="lede">What people usually ask before starting a software project with us. If yours is not here, <a class="link" href="contact.html">ask us directly</a>.</p>
    </div>
    ${art('faqs', 'Two speech bubbles, one with a question mark and one with a tick, representing questions and answers', 1200, 896)}
  </div></section>
<section class="section"><div class="wrap narrow">
  <div class="faq" data-reveal>${d.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
${cta('Still have a question?', 'Send it to us. A person replies, usually with a few questions of their own.')}`,
});

// Blog
const postCard = (post) => `<article class="card post-card" data-reveal><a class="post-cover" href="${postUrl(post)}" tabindex="-1"><img src="assets/img/blog-${post.slug}.webp" alt="${esc(post.alt)}" width="1376" height="768" loading="lazy"></a><p class="post-meta"><span>${esc(post.tag)}</span>${fmtDate(post.date)} · ${post.minutes} min read</p><h2><a href="${postUrl(post)}">${esc(post.title)}</a></h2><p>${esc(post.desc)}</p><a class="link" href="${postUrl(post)}">Read article →</a></article>`;
page({
  file: 'blog.html',
  title: `Blog | ${site.name}`,
  desc: `Practical guides from ${site.name} on planning, pricing and building business software.`,
  sheet: 'B-01',
  current: 'company.html',
  body: `<section class="page-hero"><div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="tag">Software development blog</p>
      <h1>Notes from <em>the drawing board.</em></h1>
      <p class="lede">Practical guides on planning, pricing and building business software, written for the people who have to decide.</p>
    </div>
    ${art('blog', 'An open notebook with floating pages and a pencil, representing articles and guides', 1200, 896)}
  </div></section>
<section class="section"><div class="wrap">
  <div class="grid g3">
  ${posts.map(postCard).join('\n  ')}
  </div>
</div></section>
${cta()}`,
});

posts.forEach((post) => {
  const others = posts.filter((x) => x !== post).slice(0, 2);
  page({
    file: postUrl(post),
    title: `${post.title} | ${site.short}`,
    desc: post.desc,
    sheet: 'B-' + post.slug.slice(0, 8).toUpperCase(),
    current: 'company.html',
    body: `<article>
<section class="page-hero"><div class="wrap narrow">
    <p class="crumbs"><a href="blog.html">Blog</a> / ${esc(post.tag)}</p>
    <h1 class="post-title">${esc(post.title)}</h1>
    <p class="post-meta"><span>${esc(post.tag)}</span><time datetime="${post.date}">${fmtDate(post.date)}</time> · ${post.minutes} min read · ${esc(site.name)}</p>
  </div></section>
<section class="section"><div class="wrap narrow prose">
  <figure class="post-figure"><img src="assets/img/blog-${post.slug}.webp" alt="${esc(post.alt)}" width="1376" height="768" fetchpriority="high"></figure>
  ${post.body.map(([kind, v]) => (kind === 'ul' ? `<ul class="ticks">${v.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : `<${kind}>${esc(v)}</${kind}>`)).join('\n  ')}
  <p class="after"><a class="link" href="${post.related[0]}">${esc(post.related[1])} →</a></p>
</div></section>
</article>
<section class="section alt"><div class="wrap">
  ${head('Keep reading', 'More from <em>the blog.</em>')}
  <div class="grid g2">${others.map(postCard).join('')}</div>
</div></section>
${cta()}`,
  });
});

// 404
page({
  file: '404.html',
  title: `Page not found | ${site.name}`,
  desc: 'This page does not exist.',
  sheet: 'X-404',
  current: '',
  body: `<section class="page-hero tall"><div class="wrap">
    <p class="tag">Error 404</p>
    <h1>This page <em>is not here.</em></h1>
    <p class="lede">The page you asked for does not exist or has moved.</p>
    <div class="hero-actions"><a class="btn btn-accent" href="index.html">Back to home</a><a class="btn btn-ghost" href="services.html">Browse services</a></div>
  </div></section>`,
});

export { site, practices, solutions, industries };
export const faqs = d.faqs;
export { posts };
