import type { Metadata } from "next";
import { getServicesList } from "@/lib/api/services";
import ServiceRequestForm from "@/components/sections/services/ServiceRequestForm";

export const metadata: Metadata = {
  title: "Request a Service — Skilconomy",
  description:
    "Complete the details below to initiate this engagement. Our team will review specifications before any contract or kickoff.",
};

export default async function RequestServicePage() {
  const services = await getServicesList();
  const defaultService = services[0] || {
    id: "corporate-website-starter",
    slug: "corporate-website-starter",
    title: "Corporate Website Starter [Sample]",
    category: "Website Development",
    tagline: "Turnkey web presence built for enterprise credibility.",
    description: "Responsive layout architecture, WCAG 2.1 AA accessibility, and source code handover.",
    priceMode: "starting_at",
    priceDisplay: "₦ [price pending]",
    deliveryPillText: "3 to 5 working days",
    isAvailable: true,
    capabilities: [
      "Turnkey web presence built for enterprise credibility.",
      "Responsive layout architecture (Mobile & Desktop).",
      "WCAG 2.1 AA accessibility & semantic structure audit.",
      "Handover documentation & source code repositories.",
    ],
    deliverables: [
      "Production-ready Next.js web application",
      "Tailwind design token integration",
      "Content management configuration",
    ],
  };

  return <ServiceRequestForm service={defaultService} />;
}
