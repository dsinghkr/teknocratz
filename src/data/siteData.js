// Teknocratz — Structured Enterprise Multipage Data Catalog

export const BRAND = {
  name: 'Teknocratz',
  domain: 'https://teknocratz.com',
  email: 'crm@teknocratz.com',
  tagline: 'Build it. Run it. Scale it.',
  subTagline: '1-week Discovery & PoC, production web and mobile engineering, Cloud, DevOps, FinOps, Security & continuous support.',
};

export const DELIVERY_STEPS = [
  {
    number: '01',
    phase: 'Week 1',
    title: 'Discovery & PoC',
    text: 'Architecture blueprint + working PoC in one week.',
    deliverables: ['Architecture Spec', 'Interactive PoC', 'Cloud Baseline'],
  },
  {
    number: '02',
    phase: 'Sprint 1–2',
    title: 'Production Build',
    text: 'Dedicated pod engineers hardened code, CI/CD & QA.',
    deliverables: ['Production Codebase', 'Security & QA Gates', 'Staging Preview'],
  },
  {
    number: '03',
    phase: 'Ongoing',
    title: 'Continuous Support',
    text: 'Zero-downtime launch backed by continuous engineering care.',
    deliverables: ['CDN & Observability', 'SLAs & Enhancements', 'Continuous Support'],
  },
];

export const SERVICES = [
  {
    slug: 'web-platforms',
    pillar: 'Build',
    accent: 'coral',
    icon: '⌁',
    title: 'Web Platforms & SaaS',
    shortDesc: 'Portals, dashboards & high-speed web apps.',
    heroHeadline: 'Production web platforms engineered for speed, SEO, and scale.',
    turnaround: '1-Week Discovery & PoC',
    summary: 'We architect and ship modern React, Next.js, TypeScript, and WebGL web platforms with Core Web Vitals optimization, clean APIs, and continuous post-launch engineering support.',
    capabilities: [
      'Customer-facing SaaS portals, multi-tenant dashboards & admin consoles',
      'High-conversion multipage corporate sites with structured SEO & JSON-LD',
      'Interactive 3D/WebGL, data visualization & real-time telemetry interfaces',
      'Service-worker offline caching & global CDN edge delivery',
    ],
    stack: ['React', 'TypeScript', 'Next.js / Vite', 'Node.js', 'PostgreSQL', 'AWS CloudFront'],
    outcomes: [
      { metric: '1 Week', label: 'Discovery & PoC' },
      { metric: '95+', label: 'Lighthouse score' },
      { metric: 'Continuous', label: 'Ongoing support' },
    ],
  },
  {
    slug: 'mobile-apps',
    pillar: 'Build',
    accent: 'blue',
    icon: '▣',
    title: 'Mobile Applications',
    shortDesc: 'Fluid 60 FPS iOS & Android experiences.',
    heroHeadline: 'Polished iOS & Android experiences built around real user workflows.',
    turnaround: 'Rapid Sprint Delivery',
    summary: 'From field-operations apps to consumer health and FinTech mobile products, our mobile pods build crisp, battery-conscious iOS and Android apps using React Native, Flutter, or progressive web architectures.',
    capabilities: [
      'Cross-platform iOS & Android apps with native-grade 60 FPS gestures',
      'Offline-first local sync, push notifications & biometric authentication',
      'App Store & Google Play compliance, telemetry & crash-free release pipelines',
      'Responsive PWA companions for instant zero-install browser access',
    ],
    stack: ['React Native', 'Flutter', 'Swift / Kotlin', 'PWA', 'Firebase / AWS Amplify'],
    outcomes: [
      { metric: '60 FPS', label: 'Fluid mobile touch rendering' },
      { metric: '1 codebase', label: 'iOS + Android velocity' },
      { metric: '99.9%', label: 'Crash-free session target' },
    ],
  },
  {
    slug: 'cloud-devops',
    pillar: 'Operate',
    accent: 'green',
    icon: '☁',
    title: 'Cloud & DevOps Engineering',
    shortDesc: 'AWS/Azure IaC, CI/CD & 99.95% uptime.',
    heroHeadline: 'Automated cloud foundations that deploy safely and scale effortlessly.',
    turnaround: '48-Hour Foundation Setup',
    summary: 'We eliminate manual server snowflakes and fragile deployments. Our Cloud & DevOps specialists design multi-AZ cloud architectures, Terraform IaC stacks, zero-downtime CI/CD pipelines, and practical observability.',
    capabilities: [
      'AWS, Azure & GCP landing zones, VPC networking & CloudFront edge architectures',
      'Terraform / CDK Infrastructure-as-Code & containerized ECS/EKS workloads',
      'GitHub Actions / GitLab CI zero-downtime deployment pipelines',
      'SLO-driven CloudWatch, Prometheus & OpenTelemetry alerting (noise-free)',
    ],
    stack: ['AWS', 'Terraform', 'Docker', 'Kubernetes / ECS', 'GitHub Actions', 'CloudFront'],
    outcomes: [
      { metric: '10×', label: 'Faster release cadence' },
      { metric: '99.95%', label: 'Production availability' },
      { metric: '< 5 min', label: 'Automated rollback time' },
    ],
  },
  {
    slug: 'finops',
    pillar: 'Operate',
    accent: 'gold',
    icon: '◫',
    title: 'Cloud FinOps & Cost Optimization',
    shortDesc: 'Cut cloud waste 30–45% without drag.',
    heroHeadline: 'Cut cloud waste by 30–45% while improving workload performance.',
    turnaround: '5-Day Cost Audit & Quick Wins',
    summary: 'Unchecked cloud bills quietly erode margins. Our FinOps engineers uncover idle compute, misconfigured alarms, oversized RDS/KMS spend, and egress leaks—implementing automated budgets, right-sizing, and edge caching that pay for themselves in week one.',
    capabilities: [
      'Deep AWS/Azure/GCP bill teardown & unit-economics attribution by product',
      'Idle resource reclamation, Graviton/Spot migration & Savings Plan strategy',
      'S3/CloudFront cache-first optimization to slash origin & data-transfer costs',
      'Automated anomaly alerts and Free-Tier / budget guardrails',
    ],
    stack: ['AWS Cost Explorer', 'Cur / Athena', 'CloudFront Caching', 'Terraform Policies', 'Grafana'],
    outcomes: [
      { metric: '38%', label: 'Average cloud spend reduction' },
      { metric: 'Week 1', label: 'First measurable savings' },
      { metric: '100%', label: 'Cost allocation visibility' },
    ],
  },
  {
    slug: 'security',
    pillar: 'Operate',
    accent: 'coral',
    icon: '◇',
    title: 'Cloud & Application Security',
    shortDesc: 'Private origins, IAM & OWASP hardening.',
    heroHeadline: 'Pragmatic security engineering that protects growth without red tape.',
    turnaround: 'Comprehensive Posture Audit',
    summary: 'Security works best when baked into delivery, not bolted on after an incident. We run cloud posture reviews, harden APIs and S3/CloudFront origins (OAC), enforce least-privilege IAM, and prepare teams for SOC 2 and ISO 27001 readiness.',
    capabilities: [
      'AWS IAM least-privilege hardening, S3 Origin Access Control & WAF rules',
      'OWASP Top 10 web/API vulnerability testing & security header hardening',
      'Secret scanning, dependency auditing & SBOM pipeline gates',
      'SOC 2 / ISO 27001 / HIPAA technical control implementation',
    ],
    stack: ['AWS IAM & WAF', 'OWASP ZAP', 'CloudTrail', 'KMS', 'Zero-Trust Networking'],
    outcomes: [
      { metric: 'Zero', label: 'Public bucket / credential leaks' },
      { metric: 'A+', label: 'TLS & HTTP security headers' },
      { metric: 'Audit-Ready', label: 'Documented control evidence' },
    ],
  },
  {
    slug: 'technical-staffing',
    pillar: 'Grow',
    accent: 'blue',
    icon: '◎',
    title: 'Technical Staffing & Pods',
    shortDesc: 'Engineers & specialists across all career levels and skills.',
    heroHeadline: 'Right-fit engineering talent across every career level.',
    turnaround: 'Flexible Engagements',
    summary: 'From hands-on mid-level developers to Principal Cloud, DevOps, FinOps & Security Architects—embedded seamlessly into your delivery teams.',
    capabilities: [
      'Talent across all career levels: Mid-Level, Senior, Tech Leads & Principal Architects',
      'Cross-domain skills: Cloud, DevOps, FinOps, Security, Data, Mobile & Full-Stack',
      'Flexible models: individual specialists, full pods, or Build-Operate-Transfer',
      'Hands-on technical vetting & continuous architectural peer support',
    ],
    stack: ['All Career Levels', 'Cloud & DevOps', 'FinOps & Security', 'Full-Stack & Mobile', 'Principal Architects'],
    outcomes: [
      { metric: 'All Levels', label: 'Mid to Principal talent' },
      { metric: 'Multi-Skill', label: 'Cloud, App, Sec & Data' },
      { metric: 'Flexible', label: 'Individual or team pods' },
    ],
  },
];

export const CLIENT_LOGOS = [
  { name: 'Anatomia 3D', sector: 'Medical EdTech', mark: 'A3D' },
  { name: 'MoneyMantra', sector: 'FinTech & Wealth', mark: 'MM' },
  { name: 'VelaHealth Diagnostics', sector: 'HealthTech', mark: 'VH' },
  { name: 'GridPulse Energy', sector: 'CleanTech & IoT', mark: 'GP' },
  { name: 'SwiftPort Logistics', sector: 'Supply Chain', mark: 'SP' },
  { name: 'FinLedger Cloud', sector: 'Enterprise SaaS', mark: 'FL' },
];

export const CASE_STUDIES = [
  {
    id: 'anatomia-3d',
    client: 'Anatomia (anatomia.in)',
    industry: 'HealthTech',
    accent: 'blue',
    headline: 'Interactive 3D Human Anatomy & Live Physiology Platform with 6,390+ Dissectable Structures',
    summary: 'Engineered a browser-based WebGL medical education platform featuring Male & Female cadavers across 9 anatomical strata, real-time animated physiology (cardiac conduction, ECG, respiratory alveoli, muscular sarcomeres), an infinite 2,600+ USMLE quiz engine, and 1,512 static SEO atlas pages.',
    servicesUsed: ['Web Platforms & SaaS', 'Cloud & DevOps Engineering', 'Cloud FinOps & Cost Optimization'],
    metrics: [
      { value: '6,390+', label: '3D anatomical structures' },
      { value: '1,512', label: 'Auto-generated SEO pages' },
      { value: '90%+', label: 'Edge & SW cache hit ratio' },
    ],
    quote: 'Teknocratz took an ambitious medical 3D vision and delivered a production-grade CloudFront platform with mobile performance tuning and zero-downtime releases.',
    quoteAuthor: 'Product Founder, Anatomia.in',
  },
  {
    id: 'moneymantra-fintech',
    client: 'MoneyMantra Platform',
    industry: 'FinTech',
    accent: 'green',
    headline: 'High-Throughput Personal Finance & Advisory Architecture on Hardened AWS',
    summary: 'Modernized core web portals and PostgreSQL data infrastructure with automated CI/CD, self-hosted cost-efficient database tuning, strict IAM isolation, and sub-200ms API response times.',
    servicesUsed: ['Web Platforms & SaaS', 'Cloud & DevOps Engineering', 'Cloud & Application Security'],
    metrics: [
      { value: '42%', label: 'AWS infrastructure savings' },
      { value: '99.98%', label: 'Uptime over 12 months' },
      { value: '3 days', label: 'MVP portal turnaround' },
    ],
    quote: 'Their FinOps and DevOps pod cut our monthly cloud spend nearly in half while making deployments completely push-button.',
    quoteAuthor: 'Engineering Lead, MoneyMantra',
  },
  {
    id: 'velahealth-portal',
    client: 'VelaHealth Diagnostics',
    industry: 'HealthTech',
    accent: 'coral',
    headline: 'Multi-Clinic Patient & Physician Diagnostics PoC Delivered in One Week',
    summary: 'Built a HIPAA-conscious lab operations portal unifying 14 regional diagnostic centers, role-based clinician access, automated PDF report pipelines, and real-time turnaround SLA tracking.',
    servicesUsed: ['Web Platforms & SaaS', 'Cloud & Application Security', 'Technical Staffing & Pods'],
    metrics: [
      { value: '1 Week', label: 'Discovery & working PoC' },
      { value: '14', label: 'Clinics onboarded' },
      { value: '64%', label: 'Faster report turnaround' },
    ],
    quote: 'Other agencies quoted 4 months and a six-figure discovery phase. Teknocratz put a working pilot in our doctors’ hands before Friday.',
    quoteAuthor: 'Director of Operations, VelaHealth',
  },
  {
    id: 'swiftport-mobile',
    client: 'SwiftPort Logistics',
    industry: 'Mobility',
    accent: 'gold',
    headline: 'Offline-First Driver Mobile App & Live Fleet Telemetry Control Tower',
    summary: 'Delivered a cross-platform mobile app for 1,200+ fleet drivers with offline proof-of-delivery sync, barcode scanning, and a real-time dispatch control tower backed by embedded Teknocratz SREs.',
    servicesUsed: ['Mobile Applications', 'Cloud & DevOps Engineering', 'Technical Staffing & Pods'],
    metrics: [
      { value: '1,200+', label: 'Active daily field drivers' },
      { value: '0%', label: 'Lost offline scan records' },
      { value: '6 mos', label: 'Seamless post-launch evolution' },
    ],
    quote: 'Having six months of included engineering support meant every driver feedback item was shipped within days of rollout.',
    quoteAuthor: 'VP Technology, SwiftPort Logistics',
  },
  {
    id: 'finledger-finops',
    client: 'FinLedger Cloud SaaS',
    industry: 'Cloud & FinOps',
    accent: 'blue',
    headline: 'Multi-Account AWS FinOps & Zero-Trust Security Posture Transformation',
    summary: 'Audited 18 AWS accounts across dev, staging, and production; eliminated orphaned EBS/RDS/KMS spend, migrated compute to Graviton3, locked down S3 via CloudFront OAC, and trimmed CloudWatch alarm sprawl.',
    servicesUsed: ['Cloud FinOps & Cost Optimization', 'Cloud & Application Security'],
    metrics: [
      { value: '$148K', label: 'Annualized cloud savings' },
      { value: '100%', label: 'CIS benchmark compliance' },
      { value: '5 days', label: 'Audit to remediation' },
    ],
    quote: 'Teknocratz paid for their entire engagement inside the first billing cycle and left our team with clean Terraform modules.',
    quoteAuthor: 'CTO, FinLedger Cloud',
  },
];

export const ARTICLES = [
  {
    slug: 'discovery-to-poc-in-one-week',
    category: 'Discovery & PoC',
    accent: 'coral',
    readTime: '6 min read',
    date: 'December 2026',
    author: 'Teknocratz Delivery Architecture Team',
    title: 'From Discovery to Working PoC in One Week: Building Without Technical Debt',
    excerpt: 'How structured 1-week discovery workshops, vertical-slice architecture, and automated CI/CD let teams validate real software early without accumulating debt.',
    tags: ['Discovery & PoC', 'Architecture', 'Product Engineering'],
    sections: [
      {
        heading: 'Why Traditional 16-Week Discovery Phases Stall Momentum',
        body: 'Most software delays happen long before the first line of code is validated. Endless slide decks, oversized committees, and premature microservice splits burn budget while stakeholders still have nothing tangible to test. Focused 1-week discovery replaces speculative planning with an executable architecture spec and interactive PoC.',
      },
      {
        heading: 'The 1-Week Discovery & PoC Blueprint',
        body: 'Instead of separating architecture, UX, backend, and DevOps into slow handoffs, a Teknocratz pod works in parallel: locking domain contracts, cloud security baselines, and a working vertical-slice PoC within the first week before scaling into hardened production sprints.',
      },
      {
        heading: 'Why Continuous Engineering Support Matters',
        body: 'Launch day is day one of real user feedback. With continuous engineering support available post-launch, our pods stay accountable for maintainability, observability, and iterative upgrades—ensuring fast validation never turns into brittle throwaway code.',
      },
    ],
  },
  {
    slug: 'practical-aws-finops-cut-spend-38-percent',
    category: 'FinOps',
    accent: 'gold',
    readTime: '7 min read',
    date: 'December 2026',
    author: 'Teknocratz Cloud & FinOps Practice',
    title: 'Practical AWS FinOps: Cutting Cloud Spend by 38% Without Slowing Engineering',
    excerpt: 'A field guide to eliminating hidden AWS bleed—from idle RDS/KMS keys and CloudWatch alarm sprawl to cache-first CloudFront architectures.',
    tags: ['AWS', 'FinOps', 'Cost Optimization'],
    sections: [
      {
        heading: 'The Silent Cost Leaks We Find in Almost Every AWS Account',
        body: 'Across dozens of cloud audits, the biggest surprises are rarely primary application servers. They are forgotten non-production RDS instances, unattached EBS volumes, KMS key charges from legacy stacks, cross-AZ NAT gateway traffic, and CloudWatch alarms exceeding Free Tier thresholds.',
      },
      {
        heading: 'Cache-First Edge Delivery as a FinOps Multiplier',
        body: 'Moving immutable static assets, 3D models, and pre-rendered SEO pages behind CloudFront with aggressive Cache-Control headers and client-side Service Worker caching can reduce origin S3/API requests by over 85% while simultaneously doubling perceived page speed.',
      },
      {
        heading: 'Governance Without Bureaucracy',
        body: 'Effective FinOps gives engineers instant cost visibility in pull requests and automated anomaly alerts—never blocking deployments with slow procurement tickets.',
      },
    ],
  },
  {
    slug: 'zero-downtime-cicd-for-growing-teams',
    category: 'Cloud & DevOps',
    accent: 'green',
    readTime: '5 min read',
    date: 'November 2026',
    author: 'Teknocratz SRE & DevOps Guild',
    title: 'Zero-Downtime CI/CD Blueprints for High-Compliance Engineering Teams',
    excerpt: 'How to structure immutable artifact builds, atomic CloudFront/ECS cutovers, and automated rollback gates so Friday releases are boring.',
    tags: ['DevOps', 'CI/CD', 'Reliability'],
    sections: [
      {
        heading: 'Immutable Builds + Content-Hashed Assets',
        body: 'Every commit should produce a deterministic, content-hashed bundle. By separating immutable hashed assets (cached for 1 year) from `no-cache` entry points like `index.html` and `sw.js`, users transition cleanly to new releases without broken chunks.',
      },
      {
        heading: 'Automated Pre-Deploy Verification Gates',
        body: 'Type checking, static security scans, synthetic smoke tests, and automated CloudFront invalidations turn multi-hour release checklists into a repeatable 90-second pipeline.',
      },
    ],
  },
  {
    slug: 'secure-by-design-cloud-posture-checklist',
    category: 'Security',
    accent: 'coral',
    readTime: '6 min read',
    date: 'November 2026',
    author: 'Teknocratz Security Practice',
    title: 'Secure by Design: 9 Cloud & Web Hardening Controls Every CTO Should Verify Today',
    excerpt: 'From private S3 origins with CloudFront OAC to strict CSP headers, least-privilege IAM, and zero-secret repositories.',
    tags: ['Security', 'OWASP', 'AWS OAC'],
    sections: [
      {
        heading: 'Lock Down Direct Origin Access',
        body: 'No user or scanner should ever reach your S3 storage buckets or internal application origins directly. Enforce CloudFront Origin Access Control (OAC) and private VPC subnets so every request passes through TLS 1.3 and WAF filtering.',
      },
      {
        heading: 'Browser-Level Defense in Depth',
        body: 'Strict Content-Security-Policy, HSTS, X-Content-Type-Options, and Referrer-Policy headers eliminate entire classes of XSS and clickjacking attacks with zero runtime overhead.',
      },
    ],
  },
  {
    slug: 'high-performance-mobile-webgl-and-pwa',
    category: 'Engineering',
    accent: 'blue',
    readTime: '8 min read',
    date: 'October 2026',
    author: 'Teknocratz Frontend Architecture Team',
    title: 'Engineering 60 FPS Interactive Web & 3D Experiences on Mobile Browsers',
    excerpt: 'Lessons from optimizing complex 3D medical models for mobile GPUs: lazy WebGL activation, direct rendering fast-paths, and eliminating CSS compositor bottlenecks.',
    tags: ['Performance', 'Mobile', 'WebGL'],
    sections: [
      {
        heading: 'Never Boot Heavy WebGL Before the User Needs It',
        body: 'Deferring 3D context initialization and multi-megabyte asset streams on mobile landing pages reduces initial payload to kilobytes and makes content pages scroll at native speed.',
      },
      {
        heading: 'Adaptive Mobile Render Tiers',
        body: 'Mobile tile-based GPUs penalize offscreen half-float post-processing passes and 2048px shadow maps heavily. Switching automatically to direct rendering, lightweight standard materials, and 1.25x DPR caps triples mobile FPS while preserving crisp visuals.',
      },
    ],
  },
  {
    slug: 'embedded-technical-pods-vs-traditional-hiring',
    category: 'Technical Staffing',
    accent: 'blue',
    readTime: '5 min read',
    date: 'October 2026',
    author: 'Teknocratz Talent & Delivery Leadership',
    title: 'Embedded Technical Pods vs. Traditional Recruiting: Calculating True Time-to-Value',
    excerpt: 'Why months of stalled recruiting for Cloud, DevOps, FinOps, or Full-Stack roles cost more in delayed roadmap value than embedding a vetted multi-level pod.',
    tags: ['Staffing', 'Engineering Leadership', 'Scaling'],
    sections: [
      {
        heading: 'The Hidden Opportunity Cost of Open Engineering Reqs',
        body: 'Average senior Cloud and Security hiring cycles stretch 90–140 days—during which product launches slip, cloud waste compounds, and existing engineers burn out covering gaps.',
      },
      {
        heading: 'How Teknocratz Pods Integrate on Day One',
        body: 'Our specialists join your daily standups, repositories, and architecture reviews immediately—transferring full documentation and institutional knowledge back to your internal team.',
      },
    ],
  },
];

export const WHITEPAPERS = [
  {
    slug: 'discovery-poc-delivery-playbook',
    category: 'Discovery & PoC',
    accent: 'coral',
    pages: '18 Pages · Technical Playbook',
    published: 'Q4 2026',
    edition: 'Version 2.4',
    title: 'The 1-Week Discovery & PoC Delivery Playbook',
    subtitle: 'A repeatable engineering methodology for validating architecture with a working PoC in one week and scaling with continuous support.',
    abstract: 'This whitepaper details Teknocratz’s end-to-end delivery framework: 1-week discovery & PoC validation, modular design systems, parallel pod execution, automated quality gates, and continuous post-launch engineering support.',
    keyTakeaways: [
      'How to compress 6-week discovery phases into a 1-week architecture & PoC sprint',
      'Reference repository layout, automated CI/CD templates & staging preview workflows',
      'Balancing rapid PoC validation with enterprise security, SEO, and clean maintainability',
      'KPI scorecard for sustaining velocity with continuous engineering support',
    ],
    chapters: [
      {
        title: '1. Executive Summary: Speed as a Competitive Advantage',
        content: 'Organizations win markets when feedback loops shrink from quarters to days. Rapid delivery is not "hacking together a prototype"—it is applying senior architectural judgment, pre-hardened cloud patterns, and focused scope discipline so the very first release is production-ready.',
      },
      {
        title: '2. The 3-Day Delivery Cadence',
        content: 'Day 1 establishes domain models, API schemas, responsive UI tokens, and automated deployment pipelines. Day 2 builds core user workflows and edge-case validation. Day 3 completes cross-device QA, security header hardening, SEO sitemap generation, and zero-downtime DNS/CDN cutover.',
      },
      {
        title: '3. Sustaining Velocity: The 6-Month Support Architecture',
        content: 'Every Teknocratz build includes telemetry hooks, clean modular boundaries, and six months of engineering support. Teams evolve features weekly based on real user analytics instead of guesswork.',
      },
    ],
  },
  {
    slug: 'enterprise-aws-finops-governance-framework',
    category: 'Cloud FinOps',
    accent: 'gold',
    pages: '24 Pages · Architecture Whitepaper',
    published: 'Q4 2026',
    edition: 'Version 3.1',
    title: 'Enterprise AWS FinOps Governance Framework',
    subtitle: 'Eliminating 30–45% cloud spend waste through automated tagging, edge caching, right-sizing, and real-time cost guardrails.',
    abstract: 'Designed for CTOs, VPs of Engineering, and Cloud Architects, this whitepaper provides a concrete 30-day FinOps roadmap covering AWS Cost & Usage Reports, Graviton migrations, S3/CloudFront cache-first engineering, and automated anomaly governance.',
    keyTakeaways: [
      'Top 12 AWS cost-leak patterns (orphaned RDS, NAT egress, CloudWatch alarms, KMS)',
      'Edge caching + Service Worker blueprint that cuts origin traffic by 80%+',
      'Automated Terraform tagging & unit-cost attribution per product feature',
      'Executive FinOps KPI dashboard & quarterly commitment optimization checklist',
    ],
    chapters: [
      {
        title: '1. Why Cloud Bills Outpace Revenue Growth',
        content: 'Elastic infrastructure makes provisioning effortless, but without automated lifecycle policies, non-production environments, oversized databases, and uncached origin fetches compound silently every month.',
      },
      {
        title: '2. Quick-Win 5-Day Remediation Sprint',
        content: 'Start with zero-risk wins: reclaim unattached volumes, schedule dev/staging shutdowns, trim redundant monitoring alarms into Free Tier limits, and enable CloudFront + Brotli/Gzip compression.',
      },
      {
        title: '3. Embedding FinOps Into Engineering Culture',
        content: 'Pair cost telemetry with performance metrics. When engineers see cost-per-1,000-requests alongside p95 latency, optimization becomes a natural part of software craftsmanship.',
      },
    ],
  },
  {
    slug: 'secure-by-design-cloud-architecture',
    category: 'Security',
    accent: 'green',
    pages: '20 Pages · Security Reference',
    published: 'Q3 2026',
    edition: 'Version 2.0',
    title: 'Secure-by-Design Cloud Architecture for Regulated Industries',
    subtitle: 'Zero-trust AWS foundations, Origin Access Control, OWASP API defense, and continuous compliance for HealthTech and FinTech.',
    abstract: 'A practical reference architecture for securing modern SaaS and data-sensitive platforms without grinding product teams to a halt. Covers identity boundaries, encryption, private origins, and audit-ready CI/CD evidence.',
    keyTakeaways: [
      'Private-origin S3 + CloudFront OAC + WAF architecture diagrams & policies',
      'Least-privilege IAM role boundaries & short-lived OIDC CI/CD credentials',
      'Automated SAST, dependency scanning, and HTTP security header baselines',
      'Mapping technical controls directly to SOC 2 Type II & ISO 27001 clauses',
    ],
    chapters: [
      {
        title: '1. Shifting Security Left Without Friction',
        content: 'Traditional end-of-quarter penetration tests discover issues when fixes are most expensive. Automated guardrails in CI/CD catch misconfigurations in seconds.',
      },
      {
        title: '2. Perimeter & Origin Isolation Blueprint',
        content: 'Enforce TLS 1.3 at the edge, block direct S3/API bypasses, isolate database subnets completely from the public internet, and rotate credentials via managed secrets.',
      },
      {
        title: '3. Continuous Audit Evidence',
        content: 'Infrastructure-as-Code pull requests, immutable CloudTrail logs, and automated posture checks turn stressful annual audits into routine verification.',
      },
    ],
  },
  {
    slug: 'scaling-velocity-with-embedded-technical-pods',
    category: 'Technical Staffing',
    accent: 'blue',
    pages: '16 Pages · Leadership Guide',
    published: 'Q3 2026',
    edition: 'Version 1.8',
    title: 'Scaling Engineering Velocity with Embedded Technical Pods',
    subtitle: 'How high-growth teams close critical Cloud, DevOps, Security, and Full-Stack skill gaps across every career level.',
    abstract: 'An executive guide comparing permanent hiring, body-shop agencies, and Teknocratz embedded technical pods across cost, onboarding speed, architecture quality, and knowledge transfer.',
    keyTakeaways: [
      'Total Cost of Vacancy (TCOV) model for senior Cloud, DevOps, and Security roles',
      'How to structure 2-to-5 person hybrid pods alongside internal product teams',
      'First-30-days onboarding playbook for immediate production impact',
      'Build-Operate-Transfer (BOT) checklist for smooth long-term handoff',
    ],
    chapters: [
      {
        title: '1. The Bottleneck Is Specialized Execution',
        content: 'Most internal teams know their domain deeply but get blocked by specialized cloud migrations, FinOps tuning, or security hardening. Embedding a targeted specialist unblocks the entire roadmap.',
      },
      {
        title: '2. Designing High-Trust Embedded Pods',
        content: 'Clear ownership, shared repositories, daily async updates, and principal-level peer reviews ensure external specialists operate with the same rigor as founding engineers.',
      },
      {
        title: '3. Clean Knowledge Transfer & Internal Enablement',
        content: 'Every engagement concludes with runbooks, Terraform modules, architecture decision records (ADRs), and pair-programming handoffs so your team owns the stack confidently.',
      },
    ],
  },
];

export const SITEMAP_GROUPS = [
  {
    title: 'Core Platform',
    links: [
      { path: '/', label: 'Home — Teknocratz Overview', desc: 'Rapid delivery model, capabilities, featured clients, and insights.' },
      { path: '/rapid-delivery', label: '1-Week Discovery & PoC', desc: 'Architecture validation, working PoC & continuous engineering support.' },
      { path: '/staffing', label: 'Technical Staffing & Pods', desc: 'Vetted Cloud, DevOps, FinOps, Security & Full-Stack specialists.' },
      { path: '/about', label: 'About Teknocratz', desc: 'Our engineering philosophy, delivery principles, and leadership.' },
      { path: '/contact', label: 'Start a Project / Contact', desc: 'Submit a project brief or reach crm@teknocratz.com directly.' },
    ],
  },
  {
    title: 'Services & Capabilities',
    links: [
      { path: '/services', label: 'All Services Overview', desc: 'Complete Build, Operate & Grow service catalog.' },
      ...SERVICES.map((s) => ({
        path: `/services/${s.slug}`,
        label: `${s.pillar} · ${s.title}`,
        desc: s.shortDesc,
      })),
    ],
  },
  {
    title: 'Clientele & Case Studies',
    links: [
      { path: '/clients', label: 'Clientele & Case Studies', desc: 'Measurable delivery outcomes across HealthTech, FinTech, Cloud & Mobility.' },
    ],
  },
  {
    title: 'Knowledge Hub — Articles',
    links: [
      { path: '/articles', label: 'All Engineering Articles', desc: 'Practical guides on rapid delivery, AWS FinOps, DevOps, and security.' },
      ...ARTICLES.map((a) => ({
        path: `/articles/${a.slug}`,
        label: a.title,
        desc: `${a.category} · ${a.readTime}`,
      })),
    ],
  },
  {
    title: 'Knowledge Hub — Whitepapers',
    links: [
      { path: '/whitepapers', label: 'All Technical Whitepapers', desc: 'In-depth executive playbooks and reference architectures.' },
      ...WHITEPAPERS.map((w) => ({
        path: `/whitepapers/${w.slug}`,
        label: w.title,
        desc: `${w.category} · ${w.pages}`,
      })),
    ],
  },
  {
    title: 'Directory & SEO',
    links: [
      { path: '/sitemap', label: 'HTML Sitemap', desc: 'Interactive directory of every page on teknocratz.com.' },
      { path: '/sitemap.xml', label: 'XML Sitemap (Search Engines)', desc: 'Machine-readable sitemap for Google, Bing & AI crawlers.', external: true },
    ],
  },
];
