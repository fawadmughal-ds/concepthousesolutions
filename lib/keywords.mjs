// Search keyword map: one primary phrase and supporting phrases per page.
// Titles stay under about 60 characters and descriptions under about 160, so Google shows them in full.
// Every phrase here names a service that the page really offers (see lib/data.mjs).
import { site, practices } from './data.mjs';

const where = site.country ? ` in ${site.country}` : '';
const B = 'Concept House';

export const keywordMap = {
  '/': {
    title: site.country ? `${site.name} | Software House${where}` : `${site.name} | Enterprise Software House`,
    desc: `${site.name} is a software house${where} for custom software, web and mobile apps, ERP, CRM, AI chatbots, cloud, cybersecurity and marketing.`,
    keywords: [`software house${where}`, `software company${where}`, 'custom software development company', 'enterprise software development', 'IT solutions company', 'web and mobile app development', 'ERP and CRM development', 'AI development company', `IT services${where}`],
  },
  '/services': {
    title: `IT Services & Software Development Services | ${B}`,
    desc: `Browse 88 IT services in 8 practices: custom software, web and mobile apps, ERP, CRM, AI, cloud, DevOps, cybersecurity, UI/UX, SEO and managed IT support.`,
    keywords: ['IT services', 'software development services', 'IT solutions', 'technology services catalogue', 'web development services', 'mobile app development services', 'cloud services', 'cybersecurity services', 'digital marketing services'],
  },
  '/services/cloud-infrastructure': {
    h2: 'Cloud migration and DevOps services',
    title: `Cloud Migration & DevOps Services | ${site.name}`,
    desc: `Cloud migration, DevOps and CI/CD, Kubernetes, infrastructure as code, managed cloud hosting, monitoring and disaster recovery on AWS, Azure and Google Cloud.`,
    keywords: ['cloud migration services', 'DevOps services', 'cloud consulting', 'managed cloud hosting', 'Kubernetes consulting', 'infrastructure as code', 'CI/CD pipeline setup', 'backup and disaster recovery', 'cloud cost optimisation', 'AWS Azure Google Cloud'],
  },
  '/services/cybersecurity': {
    h2: 'Cybersecurity services',
    title: `Cybersecurity Audit & Penetration Testing | ${B}`,
    desc: `Cybersecurity services: security audits, penetration testing, application security, SOC monitoring, incident response and compliance readiness.`,
    keywords: ['cybersecurity services', 'penetration testing services', 'security audit', 'vulnerability assessment', 'application security', 'DevSecOps', 'SOC monitoring', 'incident response', 'ISO 27001 compliance readiness', 'data protection'],
  },
  '/services/software-engineering': {
    h2: 'Custom software development services',
    title: `Custom Software & Mobile App Development | ${B}`,
    desc: `Custom software development from discovery to launch: web applications, mobile apps, SaaS products, APIs and integrations, MVPs, legacy modernisation and QA.`,
    keywords: ['custom software development', 'web application development', 'mobile app development', 'SaaS product development', 'enterprise application development', 'API development and integration', 'MVP development', 'legacy system modernisation', 'QA and test automation', 'software development company'],
  },
  '/services/enterprise-systems': {
    h2: 'ERP and CRM development services',
    title: `ERP & CRM Development and Implementation | ${B}`,
    desc: `ERP and CRM development, HRMS and payroll, inventory, POS, accounting, hospital, school and booking systems, built on Odoo or custom code.`,
    keywords: ['ERP development', 'ERP implementation', 'CRM development', 'Odoo implementation', 'HRMS and payroll software', 'inventory management system', 'point of sale system', 'hospital management system', 'school management system', 'accounting software'],
  },
  '/services/data-ai': {
    h2: 'AI chatbot development and automation services',
    title: `AI Chatbot Development, Data & Automation | ${B}`,
    desc: `AI development services: chatbots, AI agents and voice agents, WhatsApp automation, generative AI apps, machine learning, document processing and RPA.`,
    keywords: ['AI chatbot development', 'AI agent development', 'generative AI development', 'WhatsApp chatbot', 'AI voice agent', 'machine learning services', 'workflow automation', 'RPA services', 'business intelligence dashboards', 'data engineering'],
  },
  '/services/digital-experience': {
    h2: 'Web design and e-commerce services',
    title: `Web Design, UI/UX & E-Commerce Development | ${B}`,
    desc: `UI/UX design, corporate websites, e-commerce development, Shopify and WooCommerce stores, CMS and headless sites, branding and website maintenance.`,
    keywords: ['web design services', 'UI/UX design', 'website development', 'e-commerce development', 'Shopify development', 'WooCommerce development', 'corporate website design', 'headless CMS website', 'brand identity design', 'website maintenance'],
  },
  '/services/digital-growth': {
    h2: 'SEO and digital marketing services',
    title: `SEO & Digital Marketing Services | ${site.name}`,
    desc: `SEO, AI search optimisation, Google and social media ads, social media marketing, content, email automation and lead generation in one programme.`,
    keywords: ['SEO services', 'digital marketing services', 'AI search optimisation', 'PPC management', 'social media marketing', 'content marketing', 'email marketing automation', 'lead generation', 'conversion rate optimisation', 'app store optimisation'],
  },
  '/services/managed-services': {
    h2: 'Managed IT services',
    title: `Managed IT Services & IT Staff Augmentation | ${B}`,
    desc: `IT consulting, technology audits, virtual CTO, application support and maintenance, managed IT helpdesk, dedicated development teams and staff augmentation.`,
    keywords: ['managed IT services', 'IT staff augmentation', 'dedicated development team', 'IT consulting', 'digital transformation consulting', 'application support and maintenance', 'virtual CTO', 'technology audit', 'IT helpdesk support', 'hire software developers'],
  },
  '/solutions': {
    title: `Business Software Solutions: ERP, AI & Cloud | ${B}`,
    desc: `Packaged business software solutions: enterprise operations suite, AI service desk, legacy modernisation, secure cloud, dashboards, e-commerce and MVPs.`,
    keywords: ['business software solutions', 'enterprise solutions', 'AI customer service solution', 'legacy modernisation', 'e-commerce launch package', 'startup MVP development', 'business intelligence solution', 'cloud landing zone'],
  },
  '/industries': {
    title: `Industry Software Solutions for 13 Sectors | ${B}`,
    desc: `Industry software solutions for banking and fintech, healthcare, education, retail, manufacturing, logistics, real estate, government and startups.`,
    keywords: ['industry software solutions', 'fintech software development', 'healthcare software development', 'education software', 'retail and e-commerce software', 'manufacturing software', 'logistics software', 'real estate software', 'government IT solutions', 'SaaS development for startups'],
  },
  '/approach': {
    title: `Software Development Process & Pricing | ${B}`,
    desc: `Our software development process in six stages, with fixed-price, time and materials, dedicated team and managed service models.`,
    keywords: ['software development process', 'agile software development', 'fixed price software project', 'time and materials', 'dedicated team model', 'build operate transfer', 'software project pricing', 'technology stack'],
  },
  '/company': {
    title: `About ${site.name} | Software Company${where}`,
    desc: `About ${site.name}, an enterprise software company${where}: our mission, principles, delivery standards and who we work with.`,
    keywords: [`software company${where}`, `IT company${where}`, 'about Concept House Solutions', 'enterprise software house', 'software development partner'],
  },
  '/careers': {
    title: `Software Jobs & Internships${where} | ${B}`,
    desc: `Careers at ${site.name}: software jobs and internships${where} in engineering, design, data, AI and cloud, plus graduate trainee programmes.`,
    keywords: [`software jobs and internships${where}`, `software engineering jobs${where}`, `software internships${where}`, 'graduate trainee programme', 'developer jobs', 'UI/UX designer jobs', 'IT careers', 'software house careers'],
  },
  '/faqs': {
    title: `Software Development FAQs | ${site.name}`,
    desc: `Answers about working with ${site.name}: who we work with, how projects are priced, who owns the code, timelines and support after launch.`,
    keywords: ['software development FAQs', 'software project pricing questions', 'who owns the source code', 'software house questions'],
  },
  '/blog': {
    title: `Software Development Blog & Guides | ${B}`,
    desc: `Practical guides from ${site.name} on planning, pricing and building business software: discovery, pricing models, ERP choices and more.`,
    keywords: ['software development blog', 'software project guides', 'ERP guides', 'software pricing models', 'software discovery phase'],
  },
  '/contact': {
    title: `Contact ${site.name} | Hire Software Developers`,
    desc: `Contact ${site.name} to hire software developers or start a custom software, app, ERP, AI or cloud project. We reply with a plan.`,
    keywords: ['hire software developers', 'contact Concept House Solutions', 'software development quote', 'contact software house', 'start a software project', 'IT consultation'],
  },
};

// Each practice page also targets its own service names
for (const p of practices) {
  const k = keywordMap['/services/' + p.id];
  k.keywords = [...new Set([...k.keywords, ...p.services.map(([name]) => name)])];
}

// Topics the company is known for (used in structured data and llms.txt)
export const topics = [...new Set(Object.values(keywordMap).flatMap((k) => k.keywords.slice(0, 4)))];
