"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Search, Sparkles, HelpCircle, Clock } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

interface ServiceItem {
  id: string;
  slug: string;
  category: string;
  tag: string;
  title: string;
  description: string;
  deliveryTime: string;
  pricing: string;
  isPopular?: boolean;
  filterKey: string;
}


const FILTER_TAGS = [
  { label: "All", key: "all" },
  { label: "Frontend Development", key: "frontend" },
  { label: "Backend Development", key: "backend" },
  { label: "UI/UX Design", key: "design" },
  { label: "Branding", key: "branding" },
  { label: "DevOps & Cloud Systems", key: "cloud" },
  { label: "SEO & Marketing", key: "seo" },
  { label: "AI & Automation", key: "ai" },
];

const CATALOGUE_ITEMS: ServiceItem[] = [
  {
    id: "corp-web",
    slug: "corporate-website-starter",
    category: "Technology",
    tag: "Full-Stack Web Dev",
    title: "Corporate Web Architecture (Example)",
    description:
      "High-performance corporate platforms engineered with Next.js, headless CMS, edge middleware and enterprise-grade SEO.",
    deliveryTime: "3-6 wks delivery",
    pricing: "From $ (price pending)",
    filterKey: "frontend",
  },
  {
    id: "ui-product",
    slug: "mobile-app-product-design",
    category: "Design & UX",
    tag: "UI/UX Design",
    title: "Modern UI/Product Design (Sample)",
    description:
      "Complete product UI/UX research, wireframing, high-fidelity Figma prototypes, micro-interactions and developer design tokens.",
    deliveryTime: "2-4 wks delivery",
    pricing: "From $ (price pending)",
    filterKey: "design",
  },
  {
    id: "brand-identity",
    slug: "executive-brand-identity",
    category: "Design & UX",
    tag: "Branding",
    title: "Executive Brand & Digital Identity (Sample)",
    description:
      "Full brand strategy, logomark, typography systems, color tokens, corporate stationery and digital brand guidebooks.",
    deliveryTime: "2-3 wks delivery",
    pricing: "From $ (price pending)",
    isPopular: true,
    filterKey: "branding",
  },
  {
    id: "devops-cloud",
    slug: "custom-workflow-ai-pipelines",
    category: "DevOps & Cloud",
    tag: "Cloud Systems",
    title: "Custom DevOps & Cloud Architecture (Sample)",
    description:
      "Terraform infrastructure-as-code, Docker & Kubernetes orchestration, automated CI/CD pipelines and 99.99% uptime observability.",
    deliveryTime: "Continuous delivery",
    pricing: "Custom quote",
    filterKey: "cloud",
  },
  {
    id: "ai-integration",
    slug: "custom-workflow-ai-pipelines",
    category: "Technology",
    tag: "AI Automation",
    title: "Applied Corporate AI Integration (Sample)",
    description:
      "Custom LLM agent workflows, automated ticket triage, semantic search over enterprise documents, and predictive operational pipelines.",
    deliveryTime: "Sprint based",
    pricing: "Ongoing Retainer",
    filterKey: "ai",
  },
  {
    id: "media-campaign",
    slug: "performance-ads-acceleration",
    category: "Digital Media",
    tag: "Media & Creative",
    title: "Narrative Video & Commercial Campaign (Sample)",
    description:
      "High-definition video production, animated product demo reels, narrative storytelling and high-impact commercial media assets.",
    deliveryTime: "Bi-weekly sprints",
    pricing: "From $ (price pending)",
    filterKey: "media",
  },
  {
    id: "mobile-suite",
    slug: "mobile-app-product-design",
    category: "Technology",
    tag: "Mobile Apps",
    title: "Cross-Platform Mobile App Suite (Sample)",
    description:
      "Native-feel React Native or Flutter applications for iOS & Android with offline sync, biometric security and real-time APIs.",
    deliveryTime: "4-8 wks delivery",
    pricing: "From $ (price pending)",
    filterKey: "frontend",
  },
  {
    id: "growth-ops",
    slug: "performance-ads-acceleration",
    category: "Digital Media",
    tag: "Growth Marketing",
    title: "Social Media & Growth Ops (Sample)",
    description:
      "Targeted multi-channel acquisition pipelines, data-backed conversion experiments and technical editorial content distribution.",
    deliveryTime: "Monthly sprint schedule",
    pricing: "From $ (price pending)",
    filterKey: "seo",
  },
  {
    id: "audit-compliance",
    slug: "corporate-website-starter",
    category: "Technology",
    tag: "Cybersecurity",
    title: "Performance, Audit & Compliance (Sample)",
    description:
      "In-depth security posture assessment, OWASP vulnerability audit, P99 latency optimization, and compliance architecture review.",
    deliveryTime: "Fixed audit sprint",
    pricing: "Custom quote",
    filterKey: "backend",
  },
];

export default function ServiceCatalogueSection() {
  const [activeFilter, setActiveFilter] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredItems = CATALOGUE_ITEMS.filter((item) => {
    // Filter pill match
    if (activeFilter !== "all" && item.filterKey !== activeFilter) {
      return false;
    }

    // Search query match
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      );
    }

    return true;
  });

  return (
    <section id="catalogue" className="relative w-full bg-white py-16 sm:py-24 border-b border-slate-100">
      <Container className="relative z-10 max-w-7xl">


        {/* ============================================================
            TITLE & VIEW PACKAGES ROW
           ============================================================ */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
              Service Catalogue
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-500 font-normal max-w-2xl">
              Explore our end-to-end digital services, transparent pricing frameworks and turnaround times.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/services/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-blue-50/70 hover:bg-blue-100/70 text-[#0066FF] px-5 py-2.5 text-xs font-bold transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View All Pricing</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* ============================================================
            SEARCH INPUT & FILTER CHIPS BAR
           ============================================================ */}
        <div className="mb-10 space-y-4">
          {/* Search bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services, packages or skills..."
              className="w-full rounded-full border border-slate-200 bg-slate-50/60 pl-11 pr-5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {FILTER_TAGS.map((tag) => {
              const isSelected = activeFilter === tag.key;
              return (
                <button
                  key={tag.key}
                  onClick={() => setActiveFilter(tag.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${isSelected
                      ? "bg-[#0066FF] text-white shadow-xs"
                      : "bg-slate-100/90 text-slate-600 hover:bg-slate-200/70 border border-slate-200/60"
                    }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            NINE SERVICE CARDS GRID
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch"
        >
          {filteredItems.map((item) => (
            <motion.article
              key={item.id}
              variants={staggerItemVariants}
              whileHover={cardHoverMotion}
              className={`relative flex flex-col justify-between rounded-[26px] bg-white p-7 transition-shadow duration-300 ${item.isPopular
                  ? "border-2 border-[#0066FF] shadow-xl shadow-blue-500/10"
                  : "border border-slate-200/80 shadow-xs hover:shadow-lg"
                }`}
            >
              {/* Popular Floating Badge */}
              {item.isPopular && (
                <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-[#0066FF] text-white px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                  <Sparkles className="h-3 w-3" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                {/* Header Row: Category Tag & Delivery Pill */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-block rounded-md bg-blue-50 border border-blue-200/60 px-2.5 py-1 text-[11px] font-bold text-[#0066FF]">
                    {item.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                    <Clock className="h-3 w-3 text-slate-400" />
                    <span>{item.deliveryTime}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-slate-950 tracking-tight leading-snug mb-2.5">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 font-normal mb-6">
                  {item.description}
                </p>
              </div>

              {/* Bottom Row: Pricing & Action Button */}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Starting from:</span>
                  <span className="font-extrabold text-slate-900 text-sm">{item.pricing}</span>
                </div>

                <Link
                  href={`/services/${item.slug}`}
                  className={`w-full inline-flex items-center justify-center rounded-xl py-2.5 text-xs font-bold transition-all ${item.isPopular
                      ? "bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-md shadow-blue-500/20"
                      : "bg-blue-50/70 hover:bg-blue-100/70 text-[#0066FF] border border-blue-200/60"
                    }`}
                >
                  View Details
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* ============================================================
            "NOT SURE WHICH SERVICE FITS?" CTA BANNER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 sm:mt-16 rounded-[28px] bg-[#EDF5FF] border border-blue-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0066FF] shadow-xs border border-blue-200/50">
              <HelpCircle className="h-6 w-6" />
            </span>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-slate-950 leading-tight">
                Not sure which service fits your business stage?
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 font-normal">
                Tell us your goals and our strategy team will help you select the exact scope, timeline, and next steps.
              </p>
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            <Link
              href="/services/consultation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-6 py-3 text-xs sm:text-sm font-semibold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
