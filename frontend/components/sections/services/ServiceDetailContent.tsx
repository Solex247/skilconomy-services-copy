"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Tag,
  ArrowRight,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import type { ServiceDetail } from "@/types/services";
import { isCampaignActive } from "@/types/services";

interface ServiceDetailContentProps {
  service: ServiceDetail;
  otherServices: ServiceDetail[];
}

/* ── Breadcrumb ─────────────────────────────── */
function Breadcrumb({ service }: { service: ServiceDetail }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
      <Link href="/services" className="hover:text-[#0066FF] transition-colors">Services</Link>
      <span>›</span>
      <Link href={`/services?category=${service.categoryKey}`} className="hover:text-[#0066FF] transition-colors">
        {service.category}
      </Link>
      <span>›</span>
      <span className="text-slate-900 font-semibold truncate max-w-[180px]">{service.title}</span>
    </nav>
  );
}

/* ── Price block ─────────────────────────────── */
function PriceBlock({ service }: { service: ServiceDetail }) {
  const campaignActive = isCampaignActive(service);

  return (
    <div>
      {service.priceMode === "custom_quote" ? (
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-1">Estimated Fee</p>
          <p className="text-xl font-extrabold text-slate-900">Custom quote</p>
          <p className="text-xs text-slate-500 mt-0.5">Consultation required</p>
        </div>
      ) : service.priceMode === "campaign" && service.campaign ? (
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-1">Estimated Fee</p>
          {campaignActive ? (
            <>
              <div className="flex items-baseline gap-2">
                <p className="text-xl font-extrabold text-slate-900">{service.campaign.promoPrice}</p>
                <p className="text-sm text-slate-400 line-through">{service.campaign.regularPrice}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-0.5 text-[10px] font-bold mt-1">
                <Tag className="h-2.5 w-2.5" />
                {service.campaign.label} — {service.campaign.offerEndsText}
              </span>
            </>
          ) : (
            <>
              <p className="text-xl font-extrabold text-slate-900">{service.campaign.regularPrice}</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 px-2.5 py-0.5 text-[10px] font-semibold mt-1">
                Offer expired
              </span>
            </>
          )}
        </div>
      ) : (
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-1">Estimated Fee</p>
          <p className="text-xl font-extrabold text-slate-900">{service.priceDisplay}</p>
          {service.priceSubtitle && (
            <p className="text-xs text-slate-500 mt-0.5">{service.priceSubtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}

/* ── FAQ accordion ───────────────────────────── */
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left text-sm font-semibold text-slate-900 hover:text-[#0066FF] transition-colors"
      >
        <span>{question}</span>
        {open ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-slate-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Other service mini-card ─────────────────── */
function OtherServiceCard({ service }: { service: ServiceDetail }) {
  const campaignActive = isCampaignActive(service);
  const campaignLabel = service.priceMode === "campaign" && service.campaign && campaignActive
    ? service.campaign.label : null;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col gap-2 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md p-5 transition-all"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-block rounded-full-md bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#0066FF] uppercase tracking-wide">
          {service.category}
        </span>
        {campaignLabel && (
          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5">
            <Tag className="h-2 w-2" /> {campaignLabel}
          </span>
        )}
      </div>
      <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0066FF] transition-colors leading-snug">
        {service.title}
      </h3>
      <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{service.scopeSummary}</p>
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-100">
        <span className="text-xs font-bold text-slate-900">
          {service.priceMode === "custom_quote" ? "Custom quote" : service.priceDisplay}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
          <Clock className="h-3 w-3" /> {service.deliveryPillText}
        </span>
      </div>
    </Link>
  );
}

/* ── Main component ──────────────────────────── */
export default function ServiceDetailContent({ service, otherServices }: ServiceDetailContentProps) {
  return (
    <div className="flex-1 flex flex-col bg-[#f9fafb]">
      <div className="border-b border-slate-100 bg-white py-5">
        <Container className="max-w-7xl">
          <Breadcrumb service={service} />
        </Container>
      </div>

      <Container className="max-w-7xl py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">

          {/* ── LEFT: Main content ── */}
          <div className="lg:col-span-2 space-y-8">

            {/* Title block */}
            <motion.div variants={fadeUpVariants} initial="hidden" animate="visible">
              <span className="inline-block rounded-full-md bg-blue-50 border border-blue-100 px-2.5 py-1 text-[11px] font-bold text-[#0066FF] uppercase tracking-wide mb-3">
                {service.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight mb-3">
                {service.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {service.deliveryPillText}
                </span>
                {service.isAvailable ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5">
                    <CheckCircle2 className="h-3 w-3" /> Active Spec
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-0.5">
                    <AlertCircle className="h-3 w-3" /> Currently Unavailable
                  </span>
                )}
              </div>
            </motion.div>

            {/* Problem it solves */}
            <motion.div
              variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full-lg bg-slate-100 text-slate-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-base font-bold text-slate-950">The problem it solves</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{service.problemItSolves}</p>
            </motion.div>

            {/* What you get */}
            <motion.div
              variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full-lg bg-blue-50 text-[#0066FF]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-base font-bold text-slate-950">What you get</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{service.whatYouGet}</p>
            </motion.div>

            {/* What is included */}
            <motion.div
              variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-base font-bold text-slate-950">What is included</h2>
              </div>
              <ul className="space-y-4">
                {service.whatIsIncluded.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-4 w-4 text-[#0066FF] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Who it is for */}
            <motion.div
              variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full-lg bg-indigo-50 text-indigo-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <h2 className="text-base font-bold text-slate-950">Who it is for</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{service.whoItIsFor}</p>
            </motion.div>

            {/* FAQs */}
            {service.faqs.length > 0 && (
              <motion.div
                variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs"
              >
                <h2 className="text-base font-bold text-slate-950 mb-4">Frequently Asked Questions</h2>
                {service.faqs.map((faq, i) => (
                  <FaqItem key={i} question={faq.question} answer={faq.answer} />
                ))}
              </motion.div>
            )}

            {/* CTA banner */}
            <motion.div
              variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}
              className="rounded-2xl bg-linear-to-br from-[#0066FF] to-[#004FCC] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
            >
              <div>
                <h3 className="text-lg font-extrabold">Ready to commission this service?</h3>
                <p className="text-sm text-blue-100/90 mt-1">
                  All service requests go through a scoping call before any contract or kickoff.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href={`/services/${service.slug}/request`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0066FF] font-bold px-5 py-2.5 text-sm hover:bg-blue-50 transition-colors shadow-md"
                >
                  Request this service
                </Link>
                <Link
                  href="/services/consultation"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 text-white font-semibold px-5 py-2.5 text-sm hover:bg-white/10 transition-colors"
                >
                  Request a consultation
                </Link>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Sidebar ── */}
          <div className="space-y-5">

            {/* Price card */}
            <motion.div
              variants={fadeUpVariants} initial="hidden" animate="visible"
              className="bg-white rounded-2xl border border-[#0066FF]/30 shadow-sm p-5 sticky top-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900">Selected Service Summary</h3>
                {service.isAvailable && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                    <CheckCircle2 className="h-3 w-3" /> Active Spec
                  </span>
                )}
              </div>

              <div className="mb-4">
                <span className="inline-block rounded-full-md bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#0066FF] uppercase tracking-wide mb-2">
                  {service.category}
                </span>
                <h2 className="text-lg font-extrabold text-slate-950 leading-snug">{service.title}</h2>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-slate-100">
                <PriceBlock service={service} />
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">Delivery Window</p>
                  <p className="text-sm font-bold text-[#0066FF] flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {service.deliveryPillText}
                  </p>
                </div>
              </div>

              {/* Deliverables */}
              <div className="mb-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Scope Specifications
                </p>
                <ul className="space-y-2">
                  {service.summaryDeliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0066FF] shrink-0 mt-0.5" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Notice */}
              <div className="rounded-xl bg-blue-50/60 border border-blue-100 p-3 mb-5">
                <p className="text-xs text-blue-800/80 leading-relaxed">
                  <span className="font-bold">You are not charged by submitting this request.</span>{" "}
                  All work orders undergo scoping verification prior to commitment.
                </p>
              </div>

              <div className="space-y-2.5">
                <Link
                  href={`/services/${service.slug}/request`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold py-3 text-sm transition-colors shadow-md shadow-blue-500/20"
                >
                  Request this service
                </Link>
                <Link
                  href="/services/consultation"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 text-slate-700 font-semibold py-3 text-sm hover:bg-slate-50 transition-colors"
                >
                  Request a consultation
                </Link>
              </div>

              {/* Trust signals */}
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-around text-[10px] text-slate-500 text-center">
                <div>
                  <p className="font-bold text-slate-900">Guest</p>
                  <p>request</p>
                </div>
                <div className="w-px h-6 bg-slate-200" />
                <div>
                  <p className="font-bold text-slate-900">No account</p>
                  <p>required</p>
                </div>
                <div className="w-px h-6 bg-slate-200" />
                <div>
                  <p className="font-bold text-slate-900">Milestone</p>
                  <p>audit</p>
                </div>
              </div>

              <p className="mt-4 text-[10px] text-slate-400 text-center leading-relaxed">
                <span className="font-semibold">Skilconomy Service Assurance:</span> Requests are processed under strict client NDA and non-disclosure standards.
              </p>
            </motion.div>

          </div>
        </div>

        {/* ── Other services ── */}
        {otherServices.length > 0 && (
          <motion.div
            variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={defaultViewport}
            className="mt-16"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Explore Skilconomy</p>
                <h2 className="text-2xl font-extrabold text-slate-950">Other services</h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline"
              >
                View all services <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherServices.map((s) => (
                <OtherServiceCard key={s.id} service={s} />
              ))}
            </div>
          </motion.div>
        )}
      </Container>
    </div>
  );
}
