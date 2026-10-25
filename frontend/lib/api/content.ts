import { apiClient } from "./client";
import type { CorporateContent, LabsContent, LabsProject } from "@/types/content";

/**
 * Default fallback content ensures instant SSR rendering
 * even before external network or edge handlers respond.
 */
const FALLBACK_LABS: LabsContent = {
  title: "Ideas Into Digital Experiences",
  tagline: "Applied Research, Product Incubations & Autonomous Systems",
  description:
    "Skilconomy Labs is the innovation and applied research engine of our ecosystem. We explore emerging paradigms in AI workflows, gamified health telemetry, and distributed software systems.",
  methodology: [
    {
      step: "01",
      title: "Problem Discovery & Hypothesis",
      description: "We isolate real operational bottlenecks in African enterprise systems and formulate testable digital hypotheses.",
    },
    {
      step: "02",
      title: "Rapid Prototyping & Telemetry",
      description: "Squads build high-fidelity working prototypes with embedded observability to measure latency, retention, and business lift.",
    },
    {
      step: "03",
      title: "Venture Spin-off & Commercialization",
      description: "Successful research tracks graduate into production software products or independent operating ventures.",
    },
  ],
  flagship: {
    title: "Skileman",
    tagline: "Autonomous Enterprise Knowledge & Operational Engine",
    description:
      "Our flagship research initiative consolidating multi-agent workflows, contextual indexing, and deterministic operational execution.",
    status: "Flagship",
    metrics: [
      { label: "Indexing Accuracy", value: "99.4%" },
      { label: "Response Latency", value: "<120ms" },
      { label: "Active Deployments", value: "Tier-1 Pilots" },
    ],
  },
  ventures: [
    {
      id: "sci-run",
      slug: "sci-run",
      title: "Sci Run",
      tagline: "Gamified sports fitness & wellness tracking engine",
      category: "Venture",
      status: "Active",
      statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      statusDot: "bg-emerald-500",
      description:
        "Next-generation fitness experience connecting physical activity with digital incentives, verifiable milestones, and real-time telemetry.",
      actionText: "Learn more",
      href: "/contact?subject=Sci%20Run",
      metrics: [
        { label: "Telemetry Sync", value: "Realtime" },
        { label: "Cohort", value: "Alpha 2026" },
      ],
    },
    {
      id: "game-hub",
      slug: "skilconomy-game-hub",
      title: "Skilconomy Game-hub",
      tagline: "Interactive educational gamification suite",
      category: "Venture",
      status: "Prototyping",
      statusColor: "bg-amber-50 text-amber-800 border-amber-200/80",
      statusDot: "bg-amber-500",
      description:
        "Engaging digital games exploring interactive learning models, gamified coding challenges, and multiplayer competitive mechanics.",
      actionText: "Read technical overview",
      href: "/contact?subject=Skilconomy%20Game-hub",
      metrics: [
        { label: "Challenges", value: "48+" },
        { label: "Stage", value: "Private Beta" },
      ],
    },
    {
      id: "ai-automation",
      slug: "ai-automation-systems",
      title: "AI and Business Automation Systems",
      tagline: "Autonomous enterprise operational workflows",
      category: "Venture",
      status: "Active",
      statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      statusDot: "bg-emerald-500",
      description:
        "Specialized LLM agent frameworks for automated finance reconciliation, document classification, and autonomous customer operations.",
      actionText: "Read technical overview",
      href: "/contact?subject=AI%20Automation",
      metrics: [
        { label: "Latency", value: "1.2s avg" },
        { label: "Accuracy", value: "99.8%" },
      ],
    },
    {
      id: "human-productivity",
      slug: "human-productivity-research",
      title: "Human Productivity Research",
      tagline: "Cognitive load & workplace velocity metrics",
      category: "Research",
      status: "Research",
      statusColor: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
      statusDot: "bg-indigo-500",
      description:
        "Empirical research studying developer focus, cognitive flow states, and toolchain efficiency in distributed software engineering squads.",
      actionText: "Explore research paper",
      href: "/contact?subject=Productivity%20Research",
      metrics: [
        { label: "Engineers Sampled", value: "350+" },
        { label: "Format", value: "Pre-print" },
      ],
    },
    {
      id: "workflow-engine",
      slug: "autonomous-workflow-engine",
      title: "Autonomous Workflow Engine [Sample]",
      tagline: "Self-optimizing DAG execution pipeline",
      category: "Product",
      status: "Incubation",
      statusColor: "bg-blue-50 text-blue-700 border-blue-200/80",
      statusDot: "bg-blue-500",
      description:
        "Automated event triggers, decision trees, and distributed background processing architectures designed for fault-tolerant executions.",
      actionText: "Read technical overview",
      href: "/contact?subject=Workflow%20Engine",
      metrics: [
        { label: "Throughput", value: "10k ops/sec" },
        { label: "Status", value: "Internal Canary" },
      ],
    },
  ],
};

const FALLBACK_CORPORATE: CorporateContent = {
  hero: {
    headline: "Building institutional digital capacity across Africa and emerging markets",
    subheadline:
      "Skilconomy operates as an integrated technology ecosystem: deploying verified enterprise engineering, training elite digital talent, and incubating high-conviction ventures.",
    ctaPrimary: { text: "Request a Consultation", href: "/services/consultation" },
    ctaSecondary: { text: "Explore Services", href: "/services" },
  },
  pillars: [
    {
      id: "services",
      title: "Skilconomy Services",
      description: "Engineered web architectures, mobile product design, and autonomous AI automation pipelines.",
      href: "/services",
    },
    {
      id: "training",
      title: "Skilconomy Training",
      description: "Industry-aligned technical bootcamps, apprenticeships, and executive upskilling tracks.",
      href: "/training",
    },
    {
      id: "labs",
      title: "Skilconomy Labs",
      description: "Proprietary research, algorithmic tooling, and early-stage software venture incubation.",
      href: "/labs",
    },
  ],
  stats: [
    { label: "Production Deployments", value: "99.98%" },
    { label: "Certified Engineers", value: "1,200+" },
    { label: "Venture Incubation", value: "5 Labs" },
    { label: "SLA Adherence", value: "100%" },
  ],
  assurance: {
    title: "Institutional Quality Governance",
    points: [
      "SOC-ready and WCAG 2.1 AA certified markup across all client projects.",
      "Deterministic delivery schedules backed by formal SLA milestones.",
      "Transparent pricing models with zero vendor lock-in.",
    ],
  },
};

/**
 * Fetch Labs content from the Content API with deterministic fallback
 */
export async function getLabsContent(): Promise<LabsContent> {
  try {
    const res = await apiClient.get<{ data: LabsContent }>("/content/labs");
    if (res?.data) {
      return res.data;
    }
  } catch {
    // Graceful fallback to static content
  }
  return FALLBACK_LABS;
}

/**
 * Fetch Corporate content from Content API
 */
export async function getCorporateContent(): Promise<CorporateContent> {
  try {
    const res = await apiClient.get<{ data: CorporateContent }>("/content/corporate");
    if (res?.data) {
      return res.data;
    }
  } catch {
    // Graceful fallback
  }
  return FALLBACK_CORPORATE;
}

/**
 * Helper to get a status badge configuration for Labs
 */
export function getLabsStatusConfig(status: LabsProject["status"]) {
  switch (status) {
    case "Active":
      return {
        label: "Active",
        colorClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
        dotClass: "bg-emerald-500",
      };
    case "Incubation":
      return {
        label: "Incubation",
        colorClass: "bg-blue-50 text-blue-700 border-blue-200/80",
        dotClass: "bg-blue-500",
      };
    case "Prototyping":
      return {
        label: "Prototyping",
        colorClass: "bg-amber-50 text-amber-800 border-amber-200/80",
        dotClass: "bg-amber-500",
      };
    case "Research":
      return {
        label: "Research",
        colorClass: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
        dotClass: "bg-indigo-500",
      };
    case "Flagship":
      return {
        label: "Flagship Venture",
        colorClass: "bg-purple-50 text-purple-700 border-purple-200/80",
        dotClass: "bg-purple-500",
      };
    default:
      return {
        label: status,
        colorClass: "bg-slate-50 text-slate-700 border-slate-200",
        dotClass: "bg-slate-500",
      };
  }
}
