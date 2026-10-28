/**
 * Skilconomy Services — Portfolio & Case Studies Data Store
 *
 * GOVERNANCE RULES:
 * - Portfolio showcases client work delivered via Skilconomy Services (separate from Labs).
 * - Demonstration cards must be explicitly flagged with `isSample: true` and labelled "Sample".
 * - No unverified business statistics, client logos, or fabricated testimonials.
 * - Missing metadata is tagged with [PENDING: ...] markers.
 * - Supports Confidential Client variant (hiding client identity and identifying details).
 */

export interface CaseStudyResult {
  label: string;
  metric: string;
}

export interface CaseStudyQuote {
  quote: string;
  author: string;
  role: string;
}

export interface CaseStudyGalleryItem {
  title: string;
  caption: string;
  aspectRatio?: string;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
  categoryKey: string;
  client: string;
  isConfidential: boolean;
  isSample: boolean;
  isFeatured?: boolean;
  industry: string;
  year: string;
  coverImagePlaceholderLabel: string;
  coverAccentGradient: string;
  
  // Detail content (Structured in required order)
  challenge: string;
  whatWeDid: string;
  howWeDidIt: string;
  outcome: string;

  // Optional elements (Gracefully hidden if empty)
  results?: CaseStudyResult[];
  quote?: CaseStudyQuote;
  gallery?: CaseStudyGalleryItem[];
  relatedService: {
    name: string;
    href: string;
    tagline: string;
  };
}

export interface ServiceCategoryFilter {
  key: string;
  label: string;
}

export const PORTFOLIO_CATEGORY_FILTERS: ServiceCategoryFilter[] = [
  { key: "all", label: "All" },
  { key: "frontend", label: "Frontend Development" },
  { key: "backend", label: "Backend Development" },
  { key: "design", label: "UI/UX Design" },
  { key: "branding", label: "Branding" },
  { key: "cloud", label: "DevOps & Cloud Systems" },
  { key: "ai", label: "AI & Automation" },
  { key: "media", label: "Digital Media" },
];

export const PORTFOLIO_CONFIG = {
  /**
   * Include demonstration cards for design and development review.
   * In strict production without signed-off case studies, setting this to false
   * triggers the required Launch-Day Empty State.
   */
  includeSampleContent: true,
  
  /**
   * Launch-day empty state override flag for testing.
   */
  forceEmptyState: false,

  /**
   * Request consultation destination.
   */
  consultationHref: "/contact?subject=Portfolio%20Consultation",
  
  /**
   * Request service destination.
   */
  servicesHref: "/services",
};

/**
 * FEATURED CASE STUDY (Sample for design review)
 */
export const FEATURED_CASE_STUDY: CaseStudyItem = {
  slug: "sample-fincloud-platform",
  title: "High-Throughput Banking Middleware (Sample Case Study)",
  summary:
    "Architecting resilient multi-region transaction reconciliation middleware with zero-downtime deployment pipelines for cross-border payments.",
  category: "Backend Development",
  categoryKey: "backend",
  client: "Tier-1 Regional Financial Institution",
  isConfidential: false,
  isSample: true,
  isFeatured: true,
  industry: "Financial Services & Banking",
  year: "2025",
  coverImagePlaceholderLabel: "Sample Cover: Enterprise Banking Reconciliation Middleware",
  coverAccentGradient: "from-blue-600 via-indigo-700 to-slate-900",
  challenge:
    "[PENDING: approved case study content] — The client required scalable transaction reconciliation infrastructure across multiple regional settlement clearinghouses while strictly maintaining audit compliance and sub-second batch validation.",
  whatWeDid:
    "[PENDING: approved case study content] — Skilconomy engineered an event-driven Go and Kafka architecture, implementing automated failure recovery, cryptographic audit ledgers, and edge-distributed telemetry.",
  howWeDidIt:
    "[PENDING: approved case study content] — Deployed modular microservices with Kubernetes orchestration, automated Canary rollouts, and comprehensive synthetic latency testing suites across distributed test beds.",
  outcome:
    "[PENDING: approved case study content] — Transformed batch processing reliability into real-time continuous settlement without breaking legacy ledger interfaces.",
  results: [
    { label: "Validation Throughput", metric: "[PENDING: verified result]" },
    { label: "Deployment Latency", metric: "[PENDING: verified result]" },
    { label: "Audit Conformance", metric: "[PENDING: verified result]" },
  ],
  quote: {
    quote: "[PENDING: approved client feedback / quote placeholder]",
    author: "[PENDING: approved author]",
    role: "Head of Digital Engineering",
  },
  gallery: [
    {
      title: "System Telemetry Architecture",
      caption: "Sample Architecture Blueprint: Real-time event streaming and verification nodes.",
    },
    {
      title: "Consensus Ledger Pipeline",
      caption: "Sample Data Flow: Multi-jurisdiction ledger reconciliation and audit synchronization.",
    },
    {
      title: "Observability & Alert Matrix",
      caption: "Sample Operations Console: Distributed anomaly detection and service mesh telemetry.",
    },
  ],
  relatedService: {
    name: "Corporate Web Architecture & Backend Engineering",
    href: "/services",
    tagline: "Custom enterprise backend microservices and high-throughput event processing.",
  },
};

/**
 * SIX DEMONSTRATION CASE STUDIES (Covering approved service categories)
 */
export const SAMPLE_CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "sample-cloud-infrastructure",
    title: "Multi-Cloud Kubernetes & GitOps Platform (Sample)",
    summary:
      "Automated infrastructure-as-code orchestration, zero-trust network policies, and continuous delivery pipelines for high-velocity software teams.",
    category: "DevOps & Cloud Systems",
    categoryKey: "cloud",
    client: "Confidential client",
    isConfidential: true,
    isSample: true,
    industry: "Enterprise SaaS & Cloud Infrastructure",
    year: "2025",
    coverImagePlaceholderLabel: "Sample Asset: Terraform & Kubernetes GitOps Cluster",
    coverAccentGradient: "from-teal-600 via-cyan-800 to-slate-900",
    challenge:
      "[PENDING: approved case study content] — Modernizing legacy deployment scripts into unified GitOps workflows with policy-as-code security gates.",
    whatWeDid:
      "[PENDING: approved case study content] — Built Terraform modules, ArgoCD progressive syncs, and real-time Prometheus monitoring clusters.",
    howWeDidIt:
      "[PENDING: approved case study content] — Conducted multi-phase migration using infrastructure mirroring and automated smoke tests.",
    outcome:
      "[PENDING: approved case study content] — Stabilized multi-region deployments with reproducible declarative environments.",
    results: [
      { label: "Cluster Provisioning", metric: "[PENDING: verified result]" },
      { label: "Uptime Baseline", metric: "[PENDING: verified result]" },
    ],
    gallery: [
      { title: "Cluster Topology", caption: "Sample GitOps deployment topology blueprint." },
      { title: "Observability Dashboard", caption: "Sample Prometheus & Grafana alerting layout." },
      { title: "Policy Enforcement", caption: "Sample automated compliance verification workflow." },
    ],
    relatedService: {
      name: "Custom DevOps & Cloud Architecture",
      href: "/services",
      tagline: "Terraform IaC, Docker & Kubernetes orchestration, automated CI/CD pipelines.",
    },
  },
  {
    slug: "sample-design-system",
    title: "Unified Design System & Accessible Component Kit (Sample)",
    summary:
      "Cross-platform design token architecture, accessible component specifications, and Figma-to-code workflows for engineering consistency.",
    category: "UI/UX Design",
    categoryKey: "design",
    client: "Fintech Growth Accelerator",
    isConfidential: false,
    isSample: true,
    industry: "Design Systems & Digital Products",
    year: "2024",
    coverImagePlaceholderLabel: "Sample Asset: Component Library & Design Tokens",
    coverAccentGradient: "from-purple-600 via-indigo-800 to-slate-900",
    challenge:
      "[PENDING: approved case study content] — Eliminating design debt across 6 fragmented web and mobile customer touchpoints.",
    whatWeDid:
      "[PENDING: approved case study content] — Established multi-tier token taxonomy, WCAG 2.1 AAA accessible primitives, and automated storybook documentation.",
    howWeDidIt:
      "[PENDING: approved case study content] — Partnered with cross-functional design and frontend squads through iterative sprints and usability evaluations.",
    outcome:
      "[PENDING: approved case study content] — Standardized UI velocity with zero friction between design handoff and frontend engineering.",
    gallery: [
      { title: "Token System", caption: "Sample Design Tokens: Color, typography, and spacing scales." },
      { title: "Interactive Components", caption: "Sample accessible primitives and state variations." },
      { title: "Documentation Hub", caption: "Sample Storybook documentation and living styleguide." },
    ],
    relatedService: {
      name: "Modern UI/Product Design",
      href: "/services",
      tagline: "Product UI/UX research, wireframing, Figma prototypes, and design tokens.",
    },
  },
  {
    slug: "sample-corporate-identity",
    title: "Global Rebrand & Executive Digital Identity (Sample)",
    summary:
      "Comprehensive corporate brand strategy, dynamic typographic scales, vector logomarks, and investor-ready digital brand guidelines.",
    category: "Branding",
    categoryKey: "branding",
    client: "Confidential client",
    isConfidential: true,
    isSample: true,
    industry: "Renewable Energy & CleanTech",
    year: "2024",
    coverImagePlaceholderLabel: "Sample Asset: Brand Identity & Typography Guidelines",
    coverAccentGradient: "from-amber-600 via-orange-800 to-slate-900",
    challenge:
      "[PENDING: approved case study content] — Repositioning a heritage green energy holding group for institutional international investment.",
    whatWeDid:
      "[PENDING: approved case study content] — Crafted unified brand architecture, logo geometry, executive stationery, and digital brand hubs.",
    howWeDidIt:
      "[PENDING: approved case study content] — Executed stakeholder interviews, competitive audit, and modular design system delivery.",
    outcome:
      "[PENDING: approved case study content] — Successfully launched unified brand across digital portals, annual reports, and enterprise collateral.",
    gallery: [
      { title: "Logo Geometry", caption: "Sample geometric grid construction and clearance rules." },
      { title: "Stationery System", caption: "Sample corporate executive presentation and stationery suite." },
      { title: "Digital Brand Guidelines", caption: "Sample digital guidebook for multi-agency execution." },
    ],
    relatedService: {
      name: "Executive Brand & Digital Identity",
      href: "/services",
      tagline: "Full brand strategy, logomark, typography systems, and digital guidelines.",
    },
  },
  {
    slug: "sample-ai-knowledge-agent",
    title: "Enterprise Document Intelligence & Semantic Search (Sample)",
    summary:
      "Privacy-first retrieval-augmented generation pipeline enabling multi-department discovery across 500,000 regulatory compliance documents.",
    category: "AI & Automation",
    categoryKey: "ai",
    client: "International Legal & Compliance Consortium",
    isConfidential: false,
    isSample: true,
    industry: "Legal Tech & Governance",
    year: "2025",
    coverImagePlaceholderLabel: "Sample Asset: Neural Search & Vector Index Graph",
    coverAccentGradient: "from-cyan-600 via-blue-800 to-slate-900",
    challenge:
      "[PENDING: approved case study content] — Automating regulatory cross-referencing without leaking confidential documents to public LLMs.",
    whatWeDid:
      "[PENDING: approved case study content] — Deployed private vector embeddings, role-based citation routing, and automated audit trails.",
    howWeDidIt:
      "[PENDING: approved case study content] — Benchmarked hybrid retrieval models and fine-tuned domain-specific citation verifiers.",
    outcome:
      "[PENDING: approved case study content] — Enabled legal teams to query multi-decade regulatory jurisprudence with millisecond accuracy.",
    results: [
      { label: "Search Accuracy", metric: "[PENDING: verified result]" },
      { label: "Document Processing", metric: "[PENDING: verified result]" },
    ],
    gallery: [
      { title: "Vector Embedding Pipeline", caption: "Sample chunking and neural indexing workflow." },
      { title: "Citation Verification UI", caption: "Sample side-by-side source verification workspace." },
      { title: "Access Governance Matrix", caption: "Sample compartmentalized security access rules." },
    ],
    relatedService: {
      name: "Applied Corporate AI Integration",
      href: "/services",
      tagline: "Custom LLM workflows, automated ticket triage, and semantic search.",
    },
  },
  {
    slug: "sample-headless-ecommerce",
    title: "Next.js Headless Commerce & Catalog Architecture (Sample)",
    summary:
      "Sub-second catalog rendering, localized currency checkouts, and edge-cached product search for international retail operations.",
    category: "Frontend Development",
    categoryKey: "frontend",
    client: "Confidential client",
    isConfidential: true,
    isSample: true,
    industry: "Omnichannel Retail",
    year: "2024",
    coverImagePlaceholderLabel: "Sample Asset: Headless Storefront & Edge Cache Engine",
    coverAccentGradient: "from-emerald-600 via-teal-800 to-slate-900",
    challenge:
      "[PENDING: approved case study content] — Monolithic ecommerce backend was causing slow mobile page loads and poor international checkout conversion.",
    whatWeDid:
      "[PENDING: approved case study content] — Decoupled storefront with Next.js App Router, edge middleware caching, and multi-currency payment integration.",
    howWeDidIt:
      "[PENDING: approved case study content] — Incremental static regeneration for 40,000 SKU pages and real-time inventory webhooks.",
    outcome:
      "[PENDING: approved case study content] — Drastically decreased page delivery latency across emerging mobile markets.",
    gallery: [
      { title: "Edge Cache Blueprint", caption: "Sample multi-tier edge caching and cache invalidation diagram." },
      { title: "Mobile Checkout Flow", caption: "Sample accessible multi-step checkout interface." },
      { title: "Catalog Search UI", caption: "Sample instant faceted filter and instant search bar." },
    ],
    relatedService: {
      name: "Corporate Web Architecture",
      href: "/services",
      tagline: "High-performance corporate platforms engineered with Next.js and edge middleware.",
    },
  },
  {
    slug: "sample-narrative-media",
    title: "Cinematic Product Reel & Commercial Storytelling (Sample)",
    summary:
      "Motion graphics suite, 3D product visualization, and narrative editorial campaign announcing flagship enterprise software suite.",
    category: "Digital Media",
    categoryKey: "media",
    client: "B2B Enterprise Software Suite",
    isConfidential: false,
    isSample: true,
    industry: "Enterprise Technology",
    year: "2024",
    coverImagePlaceholderLabel: "Sample Asset: 3D Product Motion Graphics Reel",
    coverAccentGradient: "from-rose-600 via-purple-900 to-slate-900",
    challenge:
      "[PENDING: approved case study content] — Communicating complex developer infrastructure concepts to executive enterprise buyers through visual media.",
    whatWeDid:
      "[PENDING: approved case study content] — Produced 3D isometric animation sequences, product walkthroughs, and multi-platform media assets.",
    howWeDidIt:
      "[PENDING: approved case study content] — Storyboarded end-to-end user journeys with custom typographic motion and spatial audio.",
    outcome:
      "[PENDING: approved case study content] — Delivered cohesive commercial campaign for product launch and keynote demonstrations.",
    gallery: [
      { title: "Motion Storyboards", caption: "Sample narrative pacing and keyframe progressions." },
      { title: "3D Spatial Renders", caption: "Sample isometric infrastructure visualization renders." },
      { title: "Editorial Cutdowns", caption: "Sample multi-ratio social and keynote media cuts." },
    ],
    relatedService: {
      name: "Narrative Video & Commercial Campaign",
      href: "/services",
      tagline: "High-definition video production, animated product demo reels, narrative storytelling.",
    },
  },
];

/**
 * Helper to retrieve all active case studies according to config.
 */
export function getAllCaseStudies(): CaseStudyItem[] {
  if (PORTFOLIO_CONFIG.forceEmptyState) {
    return [];
  }
  if (!PORTFOLIO_CONFIG.includeSampleContent) {
    // In production mode without samples, return only non-sample items
    return [FEATURED_CASE_STUDY, ...SAMPLE_CASE_STUDIES].filter((c) => !c.isSample);
  }
  return [FEATURED_CASE_STUDY, ...SAMPLE_CASE_STUDIES];
}

/**
 * Helper to find a specific case study by slug.
 */
export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  const all = getAllCaseStudies();
  return all.find((item) => item.slug === slug);
}

/**
 * Helper to find related case studies, excluding the current one.
 */
export function getMoreCaseStudies(currentSlug: string, count = 3): CaseStudyItem[] {
  const all = getAllCaseStudies().filter((item) => item.slug !== currentSlug);
  return all.slice(0, count);
}
