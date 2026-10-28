"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Building, Lock } from "lucide-react";
import { motion } from "motion/react";
import { cardHoverMotion, fadeUpVariants, defaultViewport } from "@/lib/motion";
import type { CaseStudyItem } from "@/lib/data/portfolio-data";

interface PortfolioFeaturedCardProps {
  caseStudy: CaseStudyItem;
}

export default function PortfolioFeaturedCard({ caseStudy }: PortfolioFeaturedCardProps) {
  return (
    <motion.article
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      whileHover={cardHoverMotion.whileHover}
      whileTap={cardHoverMotion.whileTap}
      className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 transition-all mb-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
        {/* Left Column: Visual Cover Image / Graphic Placeholder */}
        <div
          className={`lg:col-span-7 bg-gradient-to-tr ${caseStudy.coverAccentGradient} min-h-[300px] sm:min-h-[360px] p-8 sm:p-12 flex flex-col justify-between text-white relative overflow-hidden`}
        >
          {/* Subtle geometric pattern overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Top badges */}
          <div className="relative z-10 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-extrabold capitalize tracking-widest text-white border border-white/30">
              <Sparkles className="h-3 w-3 text-cyan-200" />
              FEATURED CASE STUDY
            </span>

            {caseStudy.isSample && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 text-slate-950 px-3 py-1 text-[10px] font-extrabold capitalize tracking-wider">
                SAMPLE DEMONSTRATION
              </span>
            )}
          </div>

          {/* Center placeholder illustration / label */}
          <div className="relative z-10 my-auto py-6">
            <div className="rounded-xl bg-black/30 backdrop-blur-md border border-white/15 p-4 max-w-md">
              <span className="text-[10px] font-mono text-cyan-300 capitalize tracking-widest block mb-1">
                Cover Asset Specification
              </span>
              <p className="text-xs font-mono text-white/90">
                {caseStudy.coverImagePlaceholderLabel}
              </p>
            </div>
          </div>

          {/* Bottom category tag */}
          <div className="relative z-10">
            <span className="text-xs font-semibold capitalize tracking-wider text-white/80">
              Service Focus • {caseStudy.category}
            </span>
          </div>
        </div>

        {/* Right Column: Case Details & CTA */}
        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-white">
          <div className="space-y-4">
            {/* Category & Client row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <span className="text-xs font-extrabold capitalize tracking-wider text-[#007AFF]">
                {caseStudy.category}
              </span>

              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                {caseStudy.isConfidential ? (
                  <>
                    <Lock className="h-3.5 w-3.5 text-amber-600" />
                    <span>Confidential client</span>
                  </>
                ) : (
                  <>
                    <Building className="h-3.5 w-3.5 text-slate-400" />
                    <span>{caseStudy.client}</span>
                  </>
                )}
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-tight">
              {caseStudy.title}
            </h3>

            {/* Two-line summary */}
            <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
              {caseStudy.summary}
            </p>

            {/* Industry & Year metadata */}
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 font-mono">
              <span>Industry: {caseStudy.industry}</span>
              <span>•</span>
              <span>Year: {caseStudy.year}</span>
            </div>
          </div>

          {/* CTA Link */}
          <div className="pt-8">
            <Link
              href={`/services/portfolio/${caseStudy.slug}`}
              className="inline-flex items-center justify-between w-full rounded-2xl bg-slate-900 hover:bg-[#007AFF] text-white px-6 py-4 text-xs sm:text-sm font-bold capitalize tracking-wider transition-colors shadow-md group/btn"
            >
              <span>Read case study</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
