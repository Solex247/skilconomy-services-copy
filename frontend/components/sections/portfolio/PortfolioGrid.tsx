"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Lock, Building, RefreshCw, AlertCircle, Inbox, Layers } from "lucide-react";
import { motion } from "motion/react";
import {
  cardHoverMotion,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";
import type { CaseStudyItem } from "@/lib/data/portfolio-data";

interface PortfolioGridProps {
  caseStudies: CaseStudyItem[];
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  onResetFilter?: () => void;
  isFilterActive?: boolean;
  isLaunchDayEmpty?: boolean;
}

export default function PortfolioGrid({
  caseStudies,
  isLoading = false,
  isError = false,
  onRetry,
  onResetFilter,
  isFilterActive = false,
  isLaunchDayEmpty = false,
}: PortfolioGridProps) {
  // ── 1. LOADING STATE ───────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading case studies"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        <span className="sr-only">Loading case studies...</span>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs animate-pulse"
          >
            <div className="h-48 bg-slate-200" />
            <div className="p-6 space-y-4">
              <div className="h-4 w-28 bg-slate-200 rounded-full" />
              <div className="h-6 w-3/4 bg-slate-200 rounded-full" />
              <div className="h-4 w-full bg-slate-100 rounded-full" />
              <div className="h-4 w-5/6 bg-slate-100 rounded-full" />
              <div className="pt-4 border-t border-slate-100 flex justify-between">
                <div className="h-4 w-24 bg-slate-200 rounded-full" />
                <div className="h-4 w-20 bg-slate-200 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // ── 2. ERROR STATE ─────────────────────────────────────────────────────────
  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-3xl border border-red-200 bg-red-50/70 p-10 sm:p-14 text-center max-w-xl mx-auto my-12"
      >
        <div className="h-12 w-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-red-950 mb-2">
          Unable to load case studies
        </h3>
        <p className="text-sm text-red-800/80 leading-relaxed mb-6">
          We encountered an error retrieving client case studies. Please verify your connection or retry.
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 text-xs font-bold capitalize tracking-wider shadow-md transition-colors cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry Loading</span>
          </button>
        )}
      </div>
    );
  }

  // ── 3. LAUNCH-DAY EMPTY STATE ──────────────────────────────────────────────
  if (isLaunchDayEmpty || (caseStudies.length === 0 && !isFilterActive)) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-slate-200 bg-white p-12 sm:p-16 text-center max-w-xl mx-auto my-8 shadow-xs"
      >
        <div className="h-14 w-14 rounded-2xl bg-blue-50 text-[#007AFF] flex items-center justify-center mx-auto mb-5 border border-blue-100">
          <Layers className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
          Case studies are coming soon.
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-8">
          In the meantime, explore our services.
        </p>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full bg-[#007AFF] hover:bg-blue-600 text-white px-8 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Explore services</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  // ── 4. EMPTY FILTER RESULT STATE ───────────────────────────────────────────
  if (caseStudies.length === 0 && isFilterActive) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-slate-200/80 bg-white p-10 sm:p-14 text-center max-w-lg mx-auto my-8 shadow-xs"
      >
        <div className="h-12 w-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
          <Inbox className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          No case studies in this category yet.
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-6">
          We are currently formalizing client case studies for this service domain.
        </p>
        {onResetFilter && (
          <button
            type="button"
            onClick={onResetFilter}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 hover:bg-[#007AFF] text-white px-6 py-2.5 text-xs font-bold capitalize tracking-wider transition-colors cursor-pointer"
          >
            <span>View all work</span>
          </button>
        )}
      </div>
    );
  }

  // ── 5. RESPONSIVE GRID (DESKTOP: 3, TABLET: 2, MOBILE: 1) WITH STAGGER MOTION ──
  return (
    <motion.div
      id="portfolio-grid-panel"
      role="tabpanel"
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
    >
      {caseStudies.map((study) => (
        <motion.article
          key={study.slug}
          variants={staggerItemVariants}
          whileHover={cardHoverMotion.whileHover}
          whileTap={cardHoverMotion.whileTap}
          className="group flex flex-col rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
        >
          {/* Card Top Banner / Visual Cover Placeholder */}
          <div
            className={`h-48 sm:h-52 bg-linear-to-tr ${study.coverAccentGradient} p-5 sm:p-6 text-white flex flex-col justify-between relative overflow-hidden`}
          >
            {/* Subtle decorative mesh */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            {/* Badges: Category & Sample Flag */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="rounded-full-md bg-white/20 backdrop-blur-xs border border-white/25 px-2.5 py-0.5 text-[10px] font-extrabold capitalize tracking-wider text-white">
                {study.category}
              </span>

              {study.isSample && (
                <span className="rounded-full bg-amber-400 text-slate-950 px-2 py-0.5 text-[9px] font-extrabold capitalize tracking-widest shadow-xs">
                  SAMPLE
                </span>
              )}
            </div>

            {/* Asset Slot Indicator */}
            <div className="relative z-10">
              <p className="text-[11px] font-mono text-cyan-200 line-clamp-2">
                {study.coverImagePlaceholderLabel}
              </p>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 bg-white">
            <div className="space-y-3">
              {/* Client row */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                {study.isConfidential ? (
                  <>
                    <Lock className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                    <span className="font-semibold text-slate-700">Confidential client</span>
                  </>
                ) : (
                  <>
                    <Building className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>{study.client}</span>
                  </>
                )}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-snug tracking-tight group-hover:text-[#007AFF] transition-colors">
                {study.title}
              </h3>

              {/* Two-line summary */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                {study.summary}
              </p>
            </div>

            {/* Bottom link: Read case study */}
            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/services/portfolio/${study.slug}`}
                className="group/link inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#007AFF] hover:underline"
              >
                <span>Read case study</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
              </Link>

              <span className="text-[10px] font-mono text-slate-400">
                {study.year}
              </span>
            </div>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
