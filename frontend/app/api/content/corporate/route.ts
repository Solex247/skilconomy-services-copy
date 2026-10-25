import { NextResponse } from "next/server";
import type { CorporateContent } from "@/types/content";

const CORPORATE_CONTENT: CorporateContent = {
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

export async function GET() {
  return NextResponse.json(
    { data: CORPORATE_CONTENT, status: 200, timestamp: new Date().toISOString() },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
