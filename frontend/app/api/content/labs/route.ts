import { NextResponse } from "next/server";
import type { LabsContent } from "@/types/content";

const LABS_CONTENT: LabsContent = {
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
      updatedAt: "2026-10-15T00:00:00Z",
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
      updatedAt: "2026-10-18T00:00:00Z",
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
      updatedAt: "2026-10-20T00:00:00Z",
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
      updatedAt: "2026-10-10T00:00:00Z",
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
      updatedAt: "2026-10-22T00:00:00Z",
    },
  ],
};

export async function GET() {
  return NextResponse.json(
    { data: LABS_CONTENT, status: 200, timestamp: new Date().toISOString() },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
