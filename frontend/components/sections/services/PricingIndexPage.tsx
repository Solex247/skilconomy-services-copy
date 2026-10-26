"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Tag,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";
import type { ServiceDetail } from "@/types/services";
import { isCampaignActive } from "@/types/services";
import { getCatalogueCategories } from "@/lib/api/services";

interface PricingIndexPageProps {
  services: ServiceDetail[];
}

const CATEGORY_GROUPS = [
  "WEBSITE DEVELOPMENT",
  "UX/UI DESIGN",
  "BRANDING",
  "AI & AUTOMATION",
  "BUSINESS SETUP PACKAGES",
  "CAC REGISTRATION & CORPORATE COMPLIANCE",
  "PITCH DECKS",
  "SOCIAL MEDIA & MARKETING",
];

/* ── Price badge render ─────────────────────────────────────── */
function PriceBadge({ service }: { service: ServiceDetail }) {
  const campaignActive = isCampaignActive(service);

  if (service.priceMode === "custom_quote") {
    return (
      <span className="font-extrabold text-slate-900 text-sm">Custom quote</span>
    );
  }

  if (service.priceMode === "campaign" && service.campaign) {
    if (campaignActive) {
      return (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-extrabold text-slate-900 text-sm">{service.campaign.promoPrice}</span>
          <span className="text-xs text-slate-400 line-through">{service.campaign.regularPrice}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 px-2 py-0.5 text-[10px] font-bold">
            <Tag className="h-2.5 w-2.5" />
            {service.campaign.label} — {service.campaign.offerEndsText}
          </span>
        </div>
      );
    } else {
      // Expired campaign — show regular price, grey badge
      return (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-extrabold text-slate-900 text-sm">{service.campaign.regularPrice}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 px-2 py-0.5 text-[10px] font-semibold">
            Offer expired
          </span>
        </div>
      );
    }
  }

  return (
    <span className="font-extrabold text-slate-900 text-sm">{service.priceDisplay}</span>
  );
}

/* ── Availability badge ─────────────────────────────────────── */
function AvailBadge({ isAvailable }: { isAvailable: boolean }) {
  if (isAvailable) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
        <CheckCircle2 className="h-3 w-3" /> Active Spec
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-100 border border-slate-200 rounded-full px-2 py-0.5">
      <AlertCircle className="h-3 w-3" /> Unavailable
    </span>
  );
}

/* ── State Simulator bar ────────────────────────────────────── */
const STATES = [
  { key: "default", label: "Default Table (All rows)" },
  { key: "campaign", label: "Campaign Focus" },
  { key: "loading", label: "Loading Skeleton" },
  { key: "empty", label: "Empty State" },
  { key: "error", label: "Error State" },
] as const;

type SimState = (typeof STATES)[number]["key"];

function StateSimulatorBar({
  active,
  onSelect,
}: {
  active: SimState;
  onSelect: (s: SimState) => void;
}) {
  return (
    <div className="w-full bg-slate-950/90 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-30 py-2 px-4">
      <div className="flex items-center gap-3 max-w-7xl mx-auto overflow-x-auto">
        <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-500 pr-2 border-r border-slate-700">
          Interactive State Previewer
        </span>
        <div className="flex items-center gap-1.5">
          {STATES.map((s) => (
            <button
              key={s.key}
              onClick={() => onSelect(s.key)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                active === s.key
                  ? "bg-[#0066FF] text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Skeleton row ────────────────────────────────────────────── */
function SkeletonRow() {
  return (
    <tr className="border-t border-slate-100">
      {[...Array(5)].map((_, i) => (
        <td key={i} className="py-5 px-4">
          <div className="h-3 bg-slate-200 rounded-full animate-pulse" style={{ width: `${60 + i * 10}%` }} />
        </td>
      ))}
    </tr>
  );
}

export default function PricingIndexPage({ services }: PricingIndexPageProps) {
  const [simState, setSimState] = React.useState<SimState>("default");
  const [activeCategory, setActiveCategory] = React.useState("all");

  const categories = React.useMemo(() => getCatalogueCategories(), []);

  /* Derive displayed services */
  const displayedServices = React.useMemo(() => {
    if (simState === "campaign") {
      return services.filter((s) => s.priceMode === "campaign");
    }
    if (activeCategory !== "all") {
      return services.filter((s) => s.categoryKey === activeCategory);
    }
    return services;
  }, [services, simState, activeCategory]);

  /* Group by categoryGroup for table sections */
  const grouped = React.useMemo(() => {
    const map = new Map<string, ServiceDetail[]>();
    for (const s of displayedServices) {
      if (!map.has(s.categoryGroup)) map.set(s.categoryGroup, []);
      map.get(s.categoryGroup)!.push(s);
    }
    return map;
  }, [displayedServices]);

  const isLoading = simState === "loading";
  const isEmpty = simState === "empty" || (simState !== "loading" && displayedServices.length === 0);
  const isError = simState === "error";

  return (
    <div className="flex-1 flex flex-col">
      {/* ── State Simulator ── */}
      <StateSimulatorBar active={simState} onSelect={setSimState} />

      <div className="flex-1 bg-[#f9fafb] py-12 sm:py-16">
        <Container className="max-w-7xl">

          {/* ── Page header ── */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mb-10"
          >
            <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
              <Link href="/services" className="hover:text-[#0066FF] transition-colors">Services</Link>
              <span>›</span>
              <span className="text-slate-900 font-semibold">Pricing</span>
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                  Pricing
                </h1>
                <p className="mt-1.5 text-sm text-slate-500 max-w-xl">
                  [PENDING: approved intro text]
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>Official Standard Rates</span>
              </div>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap items-center gap-2 mt-6">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => {
                    setActiveCategory(cat.key);
                    if (simState !== "default" && simState !== "campaign") setSimState("default");
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeCategory === cat.key
                      ? "bg-[#0066FF] text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-[#0066FF]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* ── Table ── */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
          >
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-4 px-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Service
                    </th>
                    <th className="py-4 px-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Scope Summary
                    </th>
                    <th className="py-4 px-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Pricing
                    </th>
                    <th className="py-4 px-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Delivery Window
                    </th>
                    <th className="py-4 px-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {isLoading ? (
                    <>
                      {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
                    </>
                  ) : isError ? (
                    <tr>
                      <td colSpan={5} className="py-20 text-center">
                        <div className="flex flex-col items-center gap-3 text-slate-500">
                          <AlertCircle className="h-8 w-8 text-red-400" />
                          <p className="text-sm font-medium">Failed to load pricing data.</p>
                          <button
                            onClick={() => setSimState("default")}
                            className="text-xs text-[#0066FF] hover:underline"
                          >
                            Retry
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : isEmpty ? (
                    <tr>
                      <td colSpan={5} className="py-20 text-center">
                        <div className="flex flex-col items-center gap-3 text-slate-500">
                          <Sparkles className="h-8 w-8 text-blue-200" />
                          <p className="text-sm font-medium">No services match this filter.</p>
                          <button
                            onClick={() => { setActiveCategory("all"); setSimState("default"); }}
                            className="text-xs text-[#0066FF] hover:underline"
                          >
                            Show all services
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <>
                      {Array.from(grouped.entries()).map(([group, items]) => (
                        <React.Fragment key={group}>
                          {/* Category group row */}
                          <tr className="bg-slate-50/70 border-t border-slate-100">
                            <td colSpan={5} className="py-2.5 px-4">
                              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-slate-400" />
                                {group}
                              </span>
                            </td>
                          </tr>

                          {/* Service rows */}
                          {items.map((service) => {
                            const campaignActive = isCampaignActive(service);
                            return (
                              <tr
                                key={service.id}
                                className="border-t border-slate-100 hover:bg-blue-50/30 transition-colors"
                              >
                                {/* Service name */}
                                <td className="py-5 px-4 min-w-[180px]">
                                  <div className="flex flex-col gap-1">
                                    <Link
                                      href={`/services/${service.slug}`}
                                      className="text-sm font-bold text-slate-900 hover:text-[#0066FF] transition-colors leading-snug"
                                    >
                                      {service.title}
                                    </Link>
                                    <span className="text-[11px] text-slate-400">{service.subtitle}</span>
                                    <AvailBadge isAvailable={service.isAvailable} />
                                  </div>
                                </td>

                                {/* Scope */}
                                <td className="py-5 px-4 max-w-[240px]">
                                  <p className="text-xs text-slate-600 leading-relaxed">{service.scopeSummary}</p>
                                </td>

                                {/* Pricing */}
                                <td className="py-5 px-4 min-w-[180px]">
                                  <PriceBadge service={service} />
                                </td>

                                {/* Delivery */}
                                <td className="py-5 px-4 whitespace-nowrap">
                                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                                    {service.deliveryWindow}
                                  </span>
                                </td>

                                {/* Action */}
                                <td className="py-5 px-4 whitespace-nowrap">
                                  {service.priceMode === "custom_quote" ? (
                                    <Link
                                      href="/services/consultation"
                                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline"
                                    >
                                      Request a<br />consultation
                                      <ArrowRight className="h-3 w-3" />
                                    </Link>
                                  ) : (
                                    <Link
                                      href={`/services/${service.slug}`}
                                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline"
                                    >
                                      View details
                                      <ExternalLink className="h-3 w-3" />
                                    </Link>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </React.Fragment>
                      ))}
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* ── Bottom CTA ── */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-12 rounded-[28px] bg-gradient-to-br from-[#0066FF] to-[#004FCC] text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-2">
                Advisory Services
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                Not sure what you need? Request a consultation.
              </h2>
              <p className="mt-2 text-sm text-blue-100/90 leading-relaxed">
                Our principal enterprise strategists conduct structured architectural intakes to define
                exact requirements, deliver clear milestone estimates, and ensure alignment with
                institutional standards.
              </p>
            </div>
            <Link
              href="/services/consultation"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white text-[#0066FF] font-bold px-6 py-3 text-sm hover:bg-blue-50 transition-colors shadow-lg"
            >
              Request a consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

        </Container>
      </div>
    </div>
  );
}
