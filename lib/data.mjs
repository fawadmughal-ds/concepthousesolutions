// All site content lives here. Edit this file, then run: node src/build.mjs

export const site = {
  name: 'Concept House Solutions',
  short: 'Concept House',
  tagline: 'Enterprise software, built like a house: from foundation to upkeep.',
  description:
    'Concept House Solutions is an enterprise software house. Cloud, security, software engineering, business systems, data and AI, digital experience, growth and managed services under one roof.',
  // TODO: replace with your real contact details. Empty values are hidden on the site.
  email: 'info@concepthousesolutions.com',
  careersEmail: 'careers@concepthousesolutions.com',
  phone: '',
  whatsapp: '',
  address: '',
  hours: '',
  // Country used in page titles and search phrases ("software house in ..."). Leave '' to remove it.
  country: 'Pakistan',
  city: '',
  // Public profiles. `google` is your Google Business Profile link (the share link from Google Maps).
  social: { google: '', linkedin: '', facebook: '', instagram: '', github: '' },
  year: 2026,
};

// The eight practices, drawn as levels of one building (00 = foundation, 07 = roof).
export const practices = [
  {
    id: 'cloud-infrastructure',
    level: '00',
    code: 'Foundation',
    title: 'Cloud & Infrastructure',
    tagline: 'The ground everything else stands on.',
    intro:
      'Software is only as dependable as what it runs on. We design, migrate and operate cloud and on-premise infrastructure that is repeatable, observable and sized to what you actually use.',
    outcomes: [
      'Environments you can rebuild from code, not from memory',
      'Releases that are routine instead of risky',
      'Clear visibility of uptime, performance and cloud spend',
    ],
    services: [
      ['Cloud Strategy & Migration', 'Assess workloads, choose the right landing zone and move to AWS, Azure or Google Cloud with planned cutovers and rollback paths.'],
      ['Cloud-Native Architecture', 'Scalable, fault-tolerant designs using managed services, serverless and event-driven patterns.'],
      ['DevOps & CI/CD Pipelines', 'Automated build, test and release pipelines so teams ship small changes safely and often.'],
      ['Containers & Kubernetes', 'Containerise applications and run them on tuned, observable Kubernetes clusters.'],
      ['Infrastructure as Code', 'Terraform-defined environments that are repeatable, reviewable and auditable.'],
      ['Site Reliability & Monitoring', 'Service-level objectives, alerting, logging and runbooks that make reliability measurable.'],
      ['Managed Cloud Hosting', 'We run the servers: patching, scaling, backups and monitoring handled for you.'],
      ['Database Engineering & Administration', 'Schema design, performance tuning, replication and migrations for relational and NoSQL databases.'],
      ['Network & ICT Infrastructure', 'LAN, WAN, Wi-Fi, VPN and data-centre design, deployment and support.'],
      ['Backup & Disaster Recovery', 'Tested backup schedules and recovery plans with agreed recovery time and recovery point targets.'],
      ['Cloud Cost Optimisation (FinOps)', 'Right-sizing, reserved capacity and cost dashboards that tie cloud spend to business value.'],
    ],
    tech: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Kubernetes', 'Docker', 'Terraform', 'GitHub Actions', 'GitLab CI', 'Prometheus', 'Grafana', 'PostgreSQL', 'Linux'],
  },
  {
    id: 'cybersecurity',
    level: '01',
    code: 'Shield',
    title: 'Cybersecurity & Compliance',
    tagline: 'Locks, alarms and inspections, built in from day one.',
    intro:
      'Security is cheaper to build in than to bolt on. We test what you have, harden what we build and prepare your organisation for the audits your customers and regulators expect.',
    outcomes: [
      'A prioritised list of real risks, not a generic scan report',
      'Security checks inside the delivery pipeline',
      'Evidence ready for audits and enterprise procurement',
    ],
    services: [
      ['Security Assessment & Penetration Testing', 'Manual and automated testing of web, mobile, API and network targets with a prioritised remediation plan.'],
      ['Application Security & DevSecOps', 'Threat modelling, code scanning and dependency checks wired into the delivery pipeline.'],
      ['Identity & Access Management', 'Single sign-on, multi-factor authentication and role-based access across your applications.'],
      ['Cloud Security Posture', 'Review and harden cloud accounts against misconfiguration, excess privilege and exposed data.'],
      ['Security Monitoring & SOC', 'Centralised logging, detection rules and alert triage so incidents are seen early.'],
      ['Incident Response & Forensics', 'Containment, investigation and recovery support, plus rehearsed response playbooks.'],
      ['Compliance & GRC Readiness', 'Gap analysis, policies and controls for ISO 27001, SOC 2, PCI DSS and GDPR.'],
      ['Data Protection & Privacy', 'Encryption, data classification, retention and privacy-by-design reviews.'],
      ['Network & Endpoint Security', 'Firewalls, segmentation, endpoint protection and secure remote access.'],
      ['Security Awareness Training', 'Practical training and phishing simulations for staff and engineering teams.'],
    ],
    tech: ['OWASP ASVS', 'NIST CSF', 'CIS Benchmarks', 'ISO 27001', 'SOC 2', 'PCI DSS', 'GDPR', 'SIEM', 'Zero Trust', 'SSO & MFA'],
  },
  {
    id: 'software-engineering',
    level: '02',
    code: 'Frame',
    title: 'Software & Product Engineering',
    tagline: 'The structure that carries the load.',
    intro:
      'Custom software is the frame of a digital business. We take products from discovery to production: web, mobile, SaaS and enterprise applications, engineered to be maintained for years.',
    outcomes: [
      'Working software in short, reviewable increments',
      'Code, tests and documentation you own outright',
      'Architecture that can grow without a rewrite',
    ],
    services: [
      ['Custom Software Development', 'Purpose-built applications designed around your processes rather than a vendor template.'],
      ['Web Application Development', 'Fast, secure web applications and portals with modern front-end and back-end frameworks.'],
      ['Mobile App Development', 'Native iOS and Android apps, and cross-platform apps with Flutter and React Native.'],
      ['SaaS Product Development', 'Multi-tenant architecture, subscriptions, billing and admin tooling for software products.'],
      ['Enterprise Application Development', 'Large, role-based systems with integrations, audit trails and high availability.'],
      ['API Development & System Integration', 'REST and GraphQL APIs and connectors that make separate systems work as one.'],
      ['MVP & Product Discovery', 'Workshops, prototypes and a lean first release to validate an idea before scaling it.'],
      ['Legacy Modernisation', 'Re-architect, re-platform or incrementally replace ageing systems without stopping the business.'],
      ['QA & Test Automation', 'Functional, performance and regression testing with automated suites in the pipeline.'],
      ['Solution & Microservices Architecture', 'Domain modelling and service design for systems that many teams must change at once.'],
      ['IoT & Embedded Solutions', 'Device firmware, gateways and dashboards for connected equipment and sensors.'],
      ['Blockchain & Smart Contracts', 'Ledger-based applications, tokenisation and audited smart contracts where they fit the problem.'],
      ['AR/VR & Immersive Applications', 'Training, visualisation and product experiences for headset, web and mobile.'],
    ],
    tech: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'Django', '.NET', 'Java & Spring', 'Laravel', 'Flutter', 'React Native', 'Swift', 'Kotlin', 'GraphQL'],
  },
  {
    id: 'enterprise-systems',
    level: '03',
    code: 'Systems',
    title: 'Enterprise Business Systems',
    tagline: 'The wiring and plumbing that run the business.',
    intro:
      'Operations run on systems of record. We implement, customise and integrate the platforms that hold your customers, stock, staff and finances, so data is entered once and trusted everywhere.',
    outcomes: [
      'One source of truth across departments',
      'Manual spreadsheets replaced with tracked workflows',
      'Systems that talk to each other instead of being re-keyed',
    ],
    services: [
      ['ERP Development & Integration', 'Custom ERP modules and integration with platforms such as Odoo, SAP and Microsoft Dynamics.'],
      ['CRM Development & Customisation', 'Pipelines, customer records and service workflows shaped to how your teams sell and support.'],
      ['HRMS & Payroll', 'Employee records, attendance, leave, appraisals and payroll in one system.'],
      ['Inventory & Warehouse Management', 'Stock, batches, barcoding, multi-location transfers and reorder control.'],
      ['Point of Sale & Retail Systems', 'Counter, branch and omnichannel sales tied to live inventory and accounting.'],
      ['Accounting & Finance Systems', 'Ledgers, invoicing, approvals and reporting integrated with operations.'],
      ['Supply Chain & Procurement', 'Purchase requests, vendor management, tendering and delivery tracking.'],
      ['Project & Operations Management', 'Task, resource, time and cost tracking for delivery-based organisations.'],
      ['Document Management & Approvals', 'Digital records, versioning and multi-step approval workflows with full audit history.'],
      ['Learning & Campus Management', 'LMS, admissions, fees, timetables and results for schools, universities and training teams.'],
      ['Hospital & Clinic Management', 'Appointments, patient records, billing, pharmacy and lab workflows.'],
      ['Booking & Appointment Systems', 'Online scheduling, reminders and capacity management for service businesses.'],
      ['Customer & Vendor Portals', 'Self-service portals for orders, invoices, tickets and documents.'],
    ],
    tech: ['Odoo', 'SAP integration', 'Microsoft Dynamics 365', 'Salesforce', 'Zoho', 'Custom ERP', 'REST & SOAP', 'EDI', 'PostgreSQL', 'SQL Server'],
  },
  {
    id: 'data-ai',
    level: '04',
    code: 'Intelligence',
    title: 'Data, AI & Automation',
    tagline: 'The smart layer that makes the building think.',
    intro:
      'Once systems are in place, the data they produce becomes an asset. We build the pipelines, dashboards, models and AI agents that turn that data into decisions and remove repetitive work.',
    outcomes: [
      'Dashboards leadership actually opens',
      'AI that works with your own data and systems',
      'Repetitive tasks automated with a human in the loop',
    ],
    services: [
      ['AI Strategy & Readiness', 'Identify the use cases worth building, the data they need and how to measure the result.'],
      ['Generative AI & LLM Applications', 'Knowledge assistants, drafting tools and retrieval systems grounded in your own content.'],
      ['AI Agent Development', 'Agents that carry out multi-step tasks across your tools with guardrails and human approval.'],
      ['Chatbots & Virtual Assistants', 'Web and in-app assistants for support, sales and internal help desks.'],
      ['AI Voice Agents', 'Phone agents that answer, qualify, book and hand over to staff when needed.'],
      ['WhatsApp & Conversational Automation', 'Order updates, reminders, lead capture and support flows on messaging channels.'],
      ['Machine Learning & Predictive Analytics', 'Forecasting, scoring, recommendation and anomaly detection models.'],
      ['Computer Vision', 'Image and video analysis for inspection, counting, recognition and safety.'],
      ['Intelligent Document Processing', 'Extract, classify and validate data from invoices, forms and contracts.'],
      ['Workflow Automation & RPA', 'Automate rule-based processes across systems that have no native integration.'],
      ['Data Engineering & Warehousing', 'Pipelines and warehouses that deliver clean, timely and documented data.'],
      ['Business Intelligence & Dashboards', 'KPI dashboards and self-service reporting in Power BI, Tableau and custom tools.'],
      ['MLOps & Model Governance', 'Versioning, evaluation, monitoring and controlled release of models in production.'],
    ],
    tech: ['Claude API', 'OpenAI API', 'Hugging Face', 'PyTorch', 'scikit-learn', 'Vector databases', 'n8n', 'UiPath', 'Airflow', 'dbt', 'Snowflake', 'BigQuery', 'Power BI', 'Tableau'],
  },
  {
    id: 'digital-experience',
    level: '05',
    code: 'Interior',
    title: 'Digital Experience & Commerce',
    tagline: 'The rooms people actually live in.',
    intro:
      'People judge a system by its interface. We research, design and build websites, stores and product interfaces that are clear, fast and accessible on every screen.',
    outcomes: [
      'Interfaces tested with real users before build',
      'A design system that keeps every screen consistent',
      'Pages that load fast and convert',
    ],
    services: [
      ['UI/UX Design & Prototyping', 'User flows, wireframes and interactive prototypes for web and mobile products.'],
      ['User Research & Usability Testing', 'Interviews, journey mapping and task-based testing that ground design in evidence.'],
      ['Design Systems', 'Reusable components, tokens and guidelines shared by designers and developers.'],
      ['Corporate & Enterprise Websites', 'Multi-page, multilingual websites with structured content and editorial workflows.'],
      ['E-Commerce Development', 'Custom stores with catalogue, checkout, payments, shipping and order management.'],
      ['Shopify & WooCommerce Solutions', 'Theme development, apps, migrations and integrations on leading commerce platforms.'],
      ['CMS & Headless Websites', 'WordPress, Strapi and Sanity builds with a front end your marketing team can update.'],
      ['Brand Identity & Creative Design', 'Logos, visual identity, guidelines and marketing assets.'],
      ['Accessibility (WCAG)', 'Audits and remediation so products are usable by everyone and meet WCAG criteria.'],
      ['Website Optimisation & Maintenance', 'Speed, Core Web Vitals, updates, backups and ongoing content support.'],
    ],
    tech: ['Figma', 'Next.js', 'Astro', 'WordPress', 'Strapi', 'Sanity', 'Shopify', 'WooCommerce', 'Magento', 'Stripe', 'Tailwind CSS'],
  },
  {
    id: 'digital-growth',
    level: '06',
    code: 'Frontage',
    title: 'Digital Growth & Marketing',
    tagline: 'The frontage that brings people to the door.',
    intro:
      'A finished product still needs to be found. We run search, paid, social and lifecycle marketing as one measured programme, connected to the CRM so every lead can be traced to its source.',
    outcomes: [
      'Visibility in search engines and AI answers',
      'Campaigns measured by pipeline, not impressions',
      'Marketing connected to sales data end to end',
    ],
    services: [
      ['Search Engine Optimisation (SEO)', 'Technical, on-page and content optimisation for sustainable organic traffic.'],
      ['AI Search Optimisation (AEO/GEO)', 'Structure content so it is cited by AI assistants and answer engines.'],
      ['Paid Advertising & PPC', 'Search, display, social and remarketing campaigns managed to cost-per-acquisition targets.'],
      ['Social Media Marketing', 'Channel strategy, content calendars, community management and reporting.'],
      ['Content Marketing', 'Articles, case studies, video scripts and landing pages planned around buyer questions.'],
      ['Email & Marketing Automation', 'Nurture sequences, segmentation and lifecycle messaging tied to CRM stages.'],
      ['Lead Generation & Funnels', 'Offers, landing pages and qualification flows that feed the sales team.'],
      ['Analytics & Conversion Optimisation', 'Tracking plans, dashboards and A/B tests that improve conversion rates.'],
      ['App Store Optimisation', 'Listings, keywords and creative testing for App Store and Google Play.'],
    ],
    tech: ['Google Analytics 4', 'Search Console', 'Google Ads', 'Meta Ads', 'LinkedIn Ads', 'HubSpot', 'Mailchimp', 'Looker Studio', 'Hotjar'],
  },
  {
    id: 'managed-services',
    level: '07',
    code: 'Upkeep',
    title: 'Managed Services & Advisory',
    tagline: 'The roof over it all, and the people who keep it sound.',
    intro:
      'Handover is the middle of a system’s life, not the end. We advise on what to build, supply the people to build it and keep it supported, patched and improving afterwards.',
    outcomes: [
      'A technology roadmap tied to business priorities',
      'Named people accountable for support',
      'Capacity that scales up and down with demand',
    ],
    services: [
      ['IT Consulting & Digital Transformation', 'Assess processes and technology, then plan change in sequenced, fundable steps.'],
      ['Technology Architecture & Roadmaps', 'Target architecture, build-versus-buy decisions and multi-year technology plans.'],
      ['Technology Audit & Due Diligence', 'Independent review of code, infrastructure, security and team practices.'],
      ['Virtual CTO & Product Leadership', 'Senior technology leadership on a part-time or interim basis.'],
      ['Application Support & Maintenance', 'Bug fixes, upgrades, monitoring and enhancements under an agreed service level.'],
      ['Managed IT & Helpdesk', 'User support, device management, licences and day-to-day IT operations.'],
      ['Dedicated Development Teams', 'A cross-functional team working only on your product, managed with you.'],
      ['Staff Augmentation', 'Vetted engineers, designers and analysts who join your existing team.'],
      ['Training & Knowledge Transfer', 'Workshops, documentation and handover so your people can run what we build.'],
    ],
    tech: ['ITIL-aligned service desk', 'Jira', 'Confluence', 'Microsoft 365', 'Google Workspace', 'SLA reporting', 'Runbooks'],
  },
];

// Packaged solutions. `levels` lists the practices each one combines.
export const solutions = [
  {
    id: 'enterprise-operations-suite',
    title: 'Enterprise Operations Suite',
    problem: 'Departments run on separate tools and spreadsheets, so nobody sees the whole business.',
    answer: 'One connected system for sales, stock, people and finance, with live management dashboards on top.',
    includes: ['ERP and CRM implementation', 'HR, payroll and inventory modules', 'Integrations with existing tools', 'Executive dashboards'],
    levels: ['03', '04', '00'],
  },
  {
    id: 'ai-service-desk',
    title: 'AI Service Desk',
    problem: 'Calls and messages go unanswered after hours, and staff repeat the same answers all day.',
    answer: 'Voice and chat agents that answer, qualify, book and log every conversation, handing over to people when needed.',
    includes: ['AI voice and chat agents', 'WhatsApp automation', 'CRM and booking integration', 'Human handover and review'],
    levels: ['04', '03', '02'],
  },
  {
    id: 'legacy-modernisation',
    title: 'Legacy Modernisation Programme',
    problem: 'A critical system is too old to change safely and too important to switch off.',
    answer: 'A staged replacement that moves the system to a modern, secure, cloud-ready architecture without a risky big-bang cutover.',
    includes: ['Code and architecture audit', 'Incremental re-platforming', 'Data migration', 'Security hardening'],
    levels: ['02', '00', '01'],
  },
  {
    id: 'secure-cloud-landing-zone',
    title: 'Secure Cloud Landing Zone',
    problem: 'Cloud accounts grew project by project, with no shared standards for access, cost or security.',
    answer: 'A governed cloud foundation with identity, networking, logging and cost controls defined as code.',
    includes: ['Account and network design', 'Identity and access policies', 'Monitoring and backups', 'Ongoing managed operations'],
    levels: ['00', '01', '07'],
  },
  {
    id: 'data-command-centre',
    title: 'Data Command Centre',
    problem: 'Reports are assembled by hand each month and the numbers never quite match.',
    answer: 'A governed data warehouse and a single set of dashboards that update themselves.',
    includes: ['Data pipelines and warehouse', 'KPI definitions and dashboards', 'Forecasting models', 'Source-system integration'],
    levels: ['04', '03', '00'],
  },
  {
    id: 'commerce-launch-kit',
    title: 'Commerce Launch Kit',
    problem: 'You need to sell online, and the store has to connect to stock, payments and delivery.',
    answer: 'A designed, integrated online store with the marketing set up to bring in its first customers.',
    includes: ['Store design and build', 'Payments, shipping and inventory sync', 'SEO and analytics setup', 'Launch campaigns'],
    levels: ['05', '06', '03'],
  },
  {
    id: 'startup-mvp-programme',
    title: 'Startup MVP Programme',
    problem: 'You have an idea and a deadline, and need a real product in front of users and investors.',
    answer: 'A discovery sprint, a designed prototype and a production-grade first release on scalable infrastructure.',
    includes: ['Product discovery workshop', 'UX prototype', 'MVP build and launch', 'Cloud setup and handover'],
    levels: ['02', '05', '00'],
  },
  {
    id: 'growth-engine',
    title: 'Growth Engine',
    problem: 'Marketing spend is rising, but nobody can say which channel produces customers.',
    answer: 'Search, paid and lifecycle marketing run as one programme with tracking from first click to closed deal.',
    includes: ['SEO and AI search visibility', 'Paid campaigns', 'Landing pages and funnels', 'Attribution dashboards'],
    levels: ['06', '05', '04'],
  },
];

export const industries = [
  { id: 'banking-fintech', title: 'Banking & Fintech', summary: 'Secure, auditable systems for money movement and customer onboarding.', builds: ['Digital banking and wallet apps', 'Payment and core-system integrations', 'KYC and document processing', 'Fraud and risk analytics'], solutions: ['legacy-modernisation', 'secure-cloud-landing-zone'] },
  { id: 'healthcare', title: 'Healthcare', summary: 'Patient-centred systems that respect privacy and reduce front-desk load.', builds: ['Hospital and clinic management', 'Appointment and telehealth apps', 'Lab, pharmacy and billing integration', 'AI reception and reminders'], solutions: ['ai-service-desk', 'enterprise-operations-suite'] },
  { id: 'education', title: 'Education', summary: 'Campus operations and learning delivered through one connected platform.', builds: ['Student information systems', 'Learning management systems', 'Fee, admission and exam portals', 'Parent and student mobile apps'], solutions: ['enterprise-operations-suite', 'data-command-centre'] },
  { id: 'retail-ecommerce', title: 'Retail & E-Commerce', summary: 'Stores, stock and marketing working from the same live data.', builds: ['Online stores and marketplaces', 'POS and omnichannel inventory', 'Loyalty and personalisation', 'Performance marketing'], solutions: ['commerce-launch-kit', 'growth-engine'] },
  { id: 'manufacturing', title: 'Manufacturing', summary: 'Visibility from purchase order to finished goods.', builds: ['Production planning and ERP', 'Quality and maintenance tracking', 'IoT machine monitoring', 'Demand forecasting'], solutions: ['enterprise-operations-suite', 'data-command-centre'] },
  { id: 'logistics', title: 'Logistics & Supply Chain', summary: 'Every shipment, vehicle and warehouse location tracked in real time.', builds: ['Fleet and delivery tracking', 'Warehouse management', 'Route optimisation', 'Customer tracking portals'], solutions: ['enterprise-operations-suite', 'data-command-centre'] },
  { id: 'real-estate', title: 'Real Estate & Construction', summary: 'From lead to handover, with projects and payments under control.', builds: ['Property CRM and listing portals', 'Instalment and payment systems', 'Project and site management', 'Virtual tours and visualisation'], solutions: ['growth-engine', 'ai-service-desk'] },
  { id: 'government', title: 'Government & Public Sector', summary: 'Citizen services that are accessible, secure and accountable.', builds: ['Citizen service portals', 'Document and case management', 'Open-data dashboards', 'Secure, compliant hosting'], solutions: ['secure-cloud-landing-zone', 'legacy-modernisation'] },
  { id: 'telecom', title: 'Telecom', summary: 'Tools for networks, field teams and subscriber service at scale.', builds: ['Field-force and site management', 'Self-care apps and portals', 'Billing and CRM integration', 'Network and operations dashboards'], solutions: ['data-command-centre', 'ai-service-desk'] },
  { id: 'hospitality-travel', title: 'Hospitality & Travel', summary: 'Bookings, guests and operations handled without friction.', builds: ['Booking engines and channel integration', 'Property and restaurant management', 'Guest apps and messaging', 'AI concierge and reception'], solutions: ['ai-service-desk', 'commerce-launch-kit'] },
  { id: 'professional-services', title: 'Professional Services', summary: 'Less administration, more billable work.', builds: ['Client portals and CRM', 'Time, project and billing systems', 'Document automation', 'Knowledge assistants'], solutions: ['ai-service-desk', 'growth-engine'] },
  { id: 'energy-utilities', title: 'Energy & Utilities', summary: 'Asset, metering and field data brought into one operational view.', builds: ['Asset and maintenance management', 'Metering and billing platforms', 'IoT monitoring dashboards', 'Field service mobile apps'], solutions: ['data-command-centre', 'secure-cloud-landing-zone'] },
  { id: 'startups-saas', title: 'Startups & SaaS', summary: 'From first prototype to a product that scales with its users.', builds: ['MVPs and product discovery', 'Multi-tenant SaaS platforms', 'Subscription billing', 'DevOps and scaling'], solutions: ['startup-mvp-programme', 'growth-engine'] },
];

// Delivery process. `levels` shows which practices lead each stage.
export const process = [
  { name: 'Survey', text: 'We study the site before drawing anything: goals, users, current systems, constraints and risks.', output: 'Discovery report and agreed scope' },
  { name: 'Blueprint', text: 'Architecture, UX prototypes, data model and a delivery plan with costs and milestones you can approve.', output: 'Solution design, prototype and plan' },
  { name: 'Build', text: 'Short sprints with a working demo at the end of each. You see progress in software, not slide decks.', output: 'Tested increments every sprint' },
  { name: 'Inspect', text: 'Functional, performance, security and accessibility testing, then acceptance testing with your team.', output: 'Test reports and sign-off' },
  { name: 'Handover', text: 'Planned release, data migration, training and documentation. You own the code and the keys.', output: 'Live system, documentation, training' },
  { name: 'Upkeep', text: 'Monitoring, support and a roadmap of improvements, under a service level that suits how critical the system is.', output: 'Support agreement and roadmap' },
];

export const engagement = [
  { title: 'Fixed-Scope Project', fit: 'Clear requirements and a defined deadline.', text: 'Agreed scope, price and milestones. Changes are handled through a simple change-request process.' },
  { title: 'Time & Materials', fit: 'Evolving products and research-heavy work.', text: 'Pay for the effort used, reprioritise every sprint and scale the team as the product evolves.' },
  { title: 'Dedicated Team', fit: 'Long-running products needing steady capacity.', text: 'A cross-functional team working only on your product, with our delivery management.' },
  { title: 'Staff Augmentation', fit: 'Filling skill gaps in an existing team.', text: 'Individual specialists who join your team, your tools and your process.' },
  { title: 'Managed Service', fit: 'Systems that must stay supported after launch.', text: 'Monthly retainer covering support, maintenance, monitoring and small enhancements.' },
  { title: 'Build–Operate–Transfer', fit: 'Organisations building an in-house capability.', text: 'We build and run the team and platform, then transfer both to you on an agreed date.' },
];

export const principles = [
  ['Blueprint before build', 'Nothing is built until the design, cost and plan are understood and approved.'],
  ['One accountable team', 'Strategy, design, engineering and support sit together, so nothing falls between vendors.'],
  ['Security by default', 'Threat modelling, code review and least-privilege access are part of delivery, not extras.'],
  ['Plain communication', 'A named point of contact, regular demos and honest status reports.'],
  ['You own what we build', 'Source code, infrastructure, documentation and data belong to you.'],
  ['Built to be maintained', 'Tested, documented and monitored, so the system outlasts the project.'],
];

export const standards = [
  ['Secure development', 'Delivery follows OWASP guidance, with code review and dependency scanning on every change.'],
  ['Accessibility', 'Interfaces are designed and tested against WCAG 2.2 AA criteria.'],
  ['Quality assurance', 'Automated tests and a defined acceptance process before every release.'],
  ['Data protection', 'Encryption in transit and at rest, least-privilege access and confidentiality agreements.'],
];

export const techStack = [
  ['Experience', ['React', 'Next.js', 'Vue', 'Flutter', 'React Native', 'Swift', 'Kotlin', 'Figma']],
  ['Application', ['Node.js', 'Python', '.NET', 'Java & Spring', 'Laravel', 'GraphQL', 'REST', 'Odoo']],
  ['Intelligence', ['Claude API', 'OpenAI API', 'PyTorch', 'Airflow', 'dbt', 'Snowflake', 'Power BI', 'n8n']],
  ['Foundation', ['AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Docker', 'Terraform', 'PostgreSQL', 'Redis']],
];

export const programmes = [
  { title: 'Internship Programme', who: 'Students and recent graduates', text: 'Structured, mentored placements working on real delivery tasks alongside senior engineers and designers.' },
  { title: 'Graduate Trainee Programme', who: 'Fresh graduates', text: 'Rotations across engineering, QA, cloud and data before joining a permanent delivery team.' },
  { title: 'Talent Pool', who: 'Experienced professionals', text: 'No suitable opening today? Register your profile and we will contact you when a matching role opens.' },
  { title: 'Partner & Referral Programme', who: 'Agencies, consultants and resellers', text: 'Bring us into client work as a delivery partner, or refer projects under an agreed arrangement.' },
];

export const careerTracks = ['Software Engineering', 'Mobile Development', 'UI/UX Design', 'Data & AI', 'Cloud & DevOps', 'Cybersecurity', 'Quality Assurance', 'Project Management', 'Digital Marketing', 'Business Development'];

export const hiring = [
  ['Apply', 'Send your profile for an open role, a programme or the talent pool.'],
  ['Screening', 'A short conversation about your experience and what you are looking for.'],
  ['Technical review', 'A practical exercise or portfolio review relevant to the role.'],
  ['Final interview', 'Meet the team you would join, then receive a decision.'],
];

export const faqs = [
  ['What kinds of organisations do you work with?', 'Startups building a first product, growing companies replacing spreadsheets with proper systems, and established enterprises modernising or extending what they already run.'],
  ['Can you take over or extend an existing system?', 'Yes. We begin with a technology audit of the code, infrastructure and security, then recommend whether to extend, refactor or replace it.'],
  ['Who owns the source code?', 'You do. Source code, infrastructure definitions, documentation and data are handed over to you.'],
  ['How do you price projects?', 'It depends on how well defined the work is. We offer fixed-scope, time-and-materials, dedicated team, staff augmentation, managed service and build–operate–transfer models.'],
  ['Do you provide support after launch?', 'Yes. Managed service agreements cover monitoring, maintenance, fixes and enhancements at a service level matched to the system.'],
  ['How do we start?', 'Send a short description of what you need through the contact page. We reply with questions, then propose a Survey stage to agree scope before any build begins.'],
];
