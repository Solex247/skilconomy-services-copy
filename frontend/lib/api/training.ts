import { apiClient } from "./client";
import type {
  CohortState,
  CohortStateConfig,
  ProgrammeDetail,
  WaitlistApiResponse,
  WaitlistSubmission,
} from "@/types/training";

export const COHORT_STATE_CONFIGS: Record<CohortState, CohortStateConfig> = {
  applications_open: {
    label: "January 2027 • Applications open",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    dotClass: "bg-emerald-500",
    ctaText: "Apply for This Programme →",
    ctaHref: (slug: string) => `/training/apply?programme=${encodeURIComponent(slug)}`,
    isOpen: true,
    isWaitlist: false,
  },
  applications_closing: {
    label: "January 2027 • Applications closing soon",
    subLabel: "Final 4 seats",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200/80",
    dotClass: "bg-amber-500",
    ctaText: "Apply for This Programme →",
    ctaHref: (slug: string) => `/training/apply?programme=${encodeURIComponent(slug)}`,
    isOpen: true,
    isWaitlist: false,
  },
  cohort_full: {
    label: "Cohort full • Applications closed",
    subLabel: "Waitlist active",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200/80",
    dotClass: "bg-slate-500",
    ctaText: "Join the Waitlist ↗",
    ctaHref: (slug: string) => `/training/programmes/${encodeURIComponent(slug)}/waitlist`,
    isOpen: false,
    isWaitlist: true,
  },
  coming_soon: {
    label: "January 2027 • Coming soon",
    subLabel: "Waitlist priority",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200/80",
    dotClass: "bg-blue-500",
    ctaText: "Join the Waitlist ↗",
    ctaHref: (slug: string) => `/training/programmes/${encodeURIComponent(slug)}/waitlist`,
    isOpen: false,
    isWaitlist: true,
  },
  admissions_payment: {
    label: "Admissions & Payment",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200/80",
    dotClass: "bg-purple-500",
    ctaText: "Contact Admissions →",
    ctaHref: () => `/services/consultation`,
    isOpen: false,
    isWaitlist: false,
  },
  in_progress: {
    label: "In Progress • Cohort Active",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    dotClass: "bg-indigo-500",
    ctaText: "Join Waitlist for Next Cohort ↗",
    ctaHref: (slug: string) => `/training/programmes/${encodeURIComponent(slug)}/waitlist`,
    isOpen: false,
    isWaitlist: true,
  },
  completed: {
    label: "Completed • Archival Spec",
    badgeClass: "bg-slate-50 text-slate-500 border-slate-200",
    dotClass: "bg-slate-400",
    ctaText: "Join Next Intake Waitlist ↗",
    ctaHref: (slug: string) => `/training/programmes/${encodeURIComponent(slug)}/waitlist`,
    isOpen: false,
    isWaitlist: true,
  },
};

export function getCohortStateConfig(state: CohortState): CohortStateConfig {
  return COHORT_STATE_CONFIGS[state] || COHORT_STATE_CONFIGS.applications_open;
}

/**
 * 4 flagship programmes matching the Figma specification
 */
export const PROGRAMMES_DATA: ProgrammeDetail[] = [
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing [Sample]",
    shortTitle: "Digital Marketing",
    track: "STRATEGIC GROWTH",
    trackNumber: "Track 01",
    cohortId: "Cohort 2027.1",
    intake: "January 2027",
    cohortState: "applications_open",
    description:
      "[PENDING: approved programme description. Comprehensive hands-on curriculum covers digital acquisition, search engine optimization, full-funnel analytics, and performance marketing infrastructure.]",
    overviewText:
      "[Sample text]: The Digital Marketing programme at Skilconomy provides structured, rigorous instruction covering modern acquisition funnels, digital asset positioning, and performance reporting. Learners work through end-to-end campaign architecture, search visibility, paid media operations, and data-backed creative testing within institutional guidelines.",
    overviewSecondary:
      "Instruction emphasizes reproducible methodologies, analytics integrity, and multi-channel campaign orchestration. Participants develop structured competency with core industry toolchains, compliance standards, and reporting protocol without speculative promise or anecdotal shortcuts.",
    curriculumSubtitle: "Structured curriculum modules and core competencies [Sample Outline]",
    curriculumModules: [
      {
        title: "Audience Segmentation & Strategic Funnel Architecture",
        description:
          "[Sample]: Mapping user intent across awareness, consideration, and conversion stages with audience persona frameworks.",
      },
      {
        title: "Search Engine Visibility & Organic Discovery",
        description:
          "[Sample]: On-page optimization, technical search architecture, crawl budget fundamentals, and content keyword clustering.",
      },
      {
        title: "Paid Media Planning, Bidding & Budget Allocation",
        description:
          "[Sample]: Multi-network ad campaign deployment, targeting configurations, bid optimization parameters, and creative iteration testing.",
      },
      {
        title: "Performance Analytics, Attribution & Executive Reporting",
        description:
          "[Sample]: Event tracking instrumentation, conversion attribution models, cohort behavior analytics, and dashboards for leadership.",
      },
      {
        title: "Email Marketing Automation & Retention Funnels",
        description:
          "[Sample]: Lifecycle nurturing campaigns, deliverability best practices, behavioral trigger sequences, and subscriber list segmentation.",
      },
    ],
    duration: "[PENDING: 12 Weeks]",
    format: "[PENDING: Live Online + Mentorship]",
    tuition: "[PENDING: Verified Schedule]",
    entryRequirements: "[PENDING]",
    startDate: "[PENDING]",
    liaisonHub: "[PENDING: Hub / Virtual]",
    liaisonEmail: "admissions@skilconomy.com",
    bannerVisual: "strategic-growth",
    faqs: [
      {
        question: "What are the entry prerequisites for this programme?",
        answer:
          "[Sample text]: Entry requirements are [PENDING institutional guidelines]. Basic computer literacy, consistent internet access, and proficiency in written/spoken English are standard baseline expectations for all Skilconomy programmes.",
      },
      {
        question: "How is programme instruction and format delivered?",
        answer:
          "Instruction is delivered through live interactive weekend masterclasses, structured mid-week lab assignments, and direct 1-on-1 mentorship critiques.",
      },
      {
        question: "What is the policy regarding tuition payment and refunds?",
        answer:
          "Tuition is payable via verified institutional bank transfer upon admission notice. All admission payments are final and non-refundable once cohort orientation commences.",
      },
    ],
    relatedSlugs: [
      "branding-and-social-media-management",
      "full-stack-web-and-app-development",
      "ui-ux-design",
    ],
  },
  {
    id: "branding-and-social-media-management",
    slug: "branding-and-social-media-management",
    title: "Branding and Social Media Management",
    shortTitle: "Branding and Social Media Management",
    track: "BRAND STRATEGY",
    trackNumber: "Track 02",
    cohortId: "Cohort 2027.1",
    intake: "January 2027",
    cohortState: "applications_open",
    description:
      "[PENDING: approved programme description. Studio practice in corporate identity design, multi-platform brand governance, viral social content engines, and community narrative design.]",
    overviewText:
      "A rigorous studio track covering executive corporate identity systems, brand voice typography, editorial publishing operations, and high-conversion social community management.",
    overviewSecondary:
      "Learners produce live client-grade brand guideline decks, design token palettes, and distribution frameworks for modern omni-channel media ecosystems.",
    curriculumSubtitle: "Studio curriculum modules and identity design competencies",
    curriculumModules: [
      {
        title: "Brand Strategy & Corporate Positioning Architecture",
        description:
          "Formulating market positioning, competitor whitespace discovery, and brand identity manuals.",
      },
      {
        title: "Visual Identity Systems & Design Governance",
        description:
          "Logomark development, typography scale hierarchies, digital asset libraries, and brand token design.",
      },
      {
        title: "Social Narrative & Content Engine Architecture",
        description:
          "Content pillar structuring, short-form narrative scripting, and high-velocity asset production pipelines.",
      },
      {
        title: "Community Moderation & Crisis Response Protocols",
        description:
          "Enterprise crisis escalation, sentiment measurement, and customer advocate conversion workflows.",
      },
    ],
    duration: "[PENDING: 10 Weeks]",
    format: "[PENDING: Hybrid & Studio Critiques]",
    tuition: "[PENDING: Verified Schedule]",
    entryRequirements: "[PENDING]",
    startDate: "[PENDING]",
    liaisonHub: "[PENDING: Hub / Virtual]",
    liaisonEmail: "admissions@skilconomy.com",
    bannerVisual: "brand-strategy",
    faqs: [
      {
        question: "What are the entry prerequisites for this programme?",
        answer:
          "Foundational design appreciation and standard computer literacy. Prior experience with Figma or Adobe Creative Suite is advantageous but not strictly mandatory.",
      },
      {
        question: "Do learners build a verified portfolio?",
        answer:
          "Yes. Every participant finishes with a complete institutional brand guideline and three fully rendered case studies.",
      },
    ],
    relatedSlugs: [
      "digital-marketing",
      "full-stack-web-and-app-development",
      "ui-ux-design",
    ],
  },
  {
    id: "full-stack-web-and-app-development",
    slug: "full-stack-web-and-app-development",
    title: "Full-Stack Web and App Development",
    shortTitle: "Full-Stack Web and App Development",
    track: "ENGINEERING",
    trackNumber: "Track 03",
    cohortId: "Cohort 2027.1",
    intake: "January 2027",
    cohortState: "applications_closing",
    seatsStatusText: "Final 4 seats",
    description:
      "[PENDING: approved programme description. Deep immersion in modern TypeScript, full-stack frameworks, microservice orchestration, database design, and enterprise cloud continuous integration.]",
    overviewText:
      "Engineering-grade curriculum for software builders. Covers TypeScript, modern React / Next.js Server Components, relational database architecture with PostgreSQL, and automated cloud deployments with zero downtime.",
    overviewSecondary:
      "Students build and ship multiple production services, complete with rigorous unit/integration test suites, CI/CD automated gates, and SOC-2 standard observability.",
    curriculumSubtitle: "Full-stack engineering architecture and systems curriculum",
    curriculumModules: [
      {
        title: "Modern TypeScript & Functional Software Patterns",
        description:
          "Type narrowing, generics, discriminated unions, and scalable codebase patterns for mission-critical software.",
      },
      {
        title: "Next.js App Router & Server Architecture",
        description:
          "Server components, streaming SSR, edge middleware, cache hierarchies, and Core Web Vitals optimization.",
      },
      {
        title: "Relational Database Design & High-Throughput APIs",
        description:
          "PostgreSQL query planning, schema indexing, transaction isolation levels, and REST/GraphQL interface design.",
      },
      {
        title: "CI/CD Pipelines, Docker & Cloud Infrastructure",
        description:
          "Automated GitHub Actions, containerized deployments, environment telemetry, and cloud observability.",
      },
    ],
    duration: "[PENDING: 16 Weeks]",
    format: "[PENDING: Intensive Lab Practicum]",
    tuition: "[PENDING: Verified Schedule]",
    entryRequirements: "[PENDING]",
    startDate: "[PENDING]",
    liaisonHub: "[PENDING: Hub / Virtual]",
    liaisonEmail: "admissions@skilconomy.com",
    bannerVisual: "engineering",
    faqs: [
      {
        question: "What are the entry prerequisites for this programme?",
        answer:
          "Basic understanding of programming fundamentals (variables, loops, functions). Candidates undergo a technical intake screening to ensure cohort compatibility.",
      },
      {
        question: "What hardware setup is required?",
        answer:
          "A computer with at least 8GB RAM (16GB recommended), SSD storage, and reliable internet connectivity capable of running Docker and Node.js toolchains.",
      },
    ],
    relatedSlugs: [
      "digital-marketing",
      "branding-and-social-media-management",
      "ui-ux-design",
    ],
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    track: "PRODUCT SYSTEMS",
    trackNumber: "Track 04",
    cohortId: "Cohort 2027.1",
    intake: "January 2027",
    cohortState: "cohort_full",
    seatsStatusText: "Waitlist active",
    description:
      "[PENDING: approved programme description. Comprehensive training in user research protocols, high-fidelity Figma component systems, interactive prototyping, and accessible design governance.]",
    overviewText:
      "A complete product design discipline: user discovery methodologies, information architecture, typography scales, design system tokens, and WCAG 2.1 AA certified accessibility.",
    overviewSecondary:
      "Participants work directly in Figma using production-grade auto-layout, variables, and interaction states, graduating with comprehensive end-to-end design handoffs ready for engineering teams.",
    curriculumSubtitle: "Product design system & UX research curriculum",
    curriculumModules: [
      {
        title: "User Research Synthesis & Journey Mapping",
        description:
          "Qualitative user interviews, competitive teardowns, empathy mapping, and data-backed persona development.",
      },
      {
        title: "Information Architecture & Wireframing",
        description:
          "Low-fidelity wireframing, heuristic evaluations, conversion flow mapping, and site taxonomy.",
      },
      {
        title: "Design Systems & Token Architecture in Figma",
        description:
          "Auto-layout, variables, component variants, responsive constraint grids, and atomic design tokens.",
      },
      {
        title: "High-Fidelity Interactive Prototyping & Usability Audits",
        description:
          "Micro-interactions, clickable high-fidelity flows, usability testing sessions, and developer handoff documentation.",
      },
    ],
    duration: "[PENDING: 12 Weeks]",
    format: "[PENDING: Design Studio Practice]",
    tuition: "[PENDING: Verified Schedule]",
    entryRequirements: "[PENDING]",
    startDate: "[PENDING]",
    liaisonHub: "[PENDING: Hub / Virtual]",
    liaisonEmail: "admissions@skilconomy.com",
    bannerVisual: "product-systems",
    faqs: [
      {
        question: "Is this cohort currently accepting direct applications?",
        answer:
          "The January 2027 cohort has reached full capacity. You may join the verified waitlist to secure priority reservation if a seat opens or for the subsequent intake window.",
      },
      {
        question: "Do I need a paid Figma subscription?",
        answer:
          "No. All exercises and cohort shared spaces utilize free or education/organisation sponsored Figma workspaces.",
      },
    ],
    relatedSlugs: [
      "digital-marketing",
      "branding-and-social-media-management",
      "full-stack-web-and-app-development",
    ],
  },
];

/**
 * Get all programmes with API fallback
 */
export async function getProgrammesList(): Promise<ProgrammeDetail[]> {
  try {
    const res = await apiClient.get<{ data: ProgrammeDetail[] }>("/training/programmes");
    if (res?.data && res.data.length > 0) return res.data;
  } catch {
    // deterministic fallback
  }
  return PROGRAMMES_DATA;
}

/**
 * Get single programme by slug (supports legacy alias redirects/mappings)
 */
export async function getProgrammeBySlug(slug: string): Promise<ProgrammeDetail | null> {
  const normalized = slug.toLowerCase();
  try {
    const res = await apiClient.get<{ data: ProgrammeDetail }>(`/training/programmes/${encodeURIComponent(normalized)}`);
    if (res?.data) return res.data;
  } catch {
    // deterministic fallback
  }

  // Alias checks for backwards compatibility
  if (normalized === "full-stack-engineering" || normalized === "full-stack-dev") {
    return PROGRAMMES_DATA.find((p) => p.slug === "full-stack-web-and-app-development") || null;
  }
  if (normalized === "branding-social-media") {
    return PROGRAMMES_DATA.find((p) => p.slug === "branding-and-social-media-management") || null;
  }

  return PROGRAMMES_DATA.find((p) => p.slug === normalized || p.id === normalized) || null;
}

/**
 * Submit waitlist request to backend or route handler
 */
export async function submitWaitlistRequest(
  payload: WaitlistSubmission
): Promise<WaitlistApiResponse> {
  const res = await fetch("/api/training/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to submit waitlist application.");
  }
  return data;
}
