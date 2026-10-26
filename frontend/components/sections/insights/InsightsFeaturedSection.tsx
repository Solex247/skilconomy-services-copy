"use client";

import * as React from "react";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

// Placeholder featured article thumbnail built in SVG (no external images needed)
function FeaturedThumbnail() {
  return (
    <div className="relative h-full min-h-[200px] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 via-indigo-50 to-cyan-50 flex items-center justify-center">
      {/* Abstract SVG tech illustration */}
      <svg
        className="absolute inset-0 h-full w-full opacity-60"
        viewBox="0 0 400 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="40" y="40" width="320" height="170" rx="12" fill="white" stroke="#e2e8f0" strokeWidth="1.5" />
        <rect x="60" y="60" width="80" height="60" rx="8" fill="#dbeafe" stroke="#bfdbfe" strokeWidth="1" />
        <rect x="160" y="60" width="80" height="60" rx="8" fill="#ede9fe" stroke="#ddd6fe" strokeWidth="1" />
        <rect x="260" y="60" width="80" height="60" rx="8" fill="#d1fae5" stroke="#a7f3d0" strokeWidth="1" />
        <line x1="100" y1="145" x2="100" y2="185" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="200" y1="145" x2="200" y2="185" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="300" y1="145" x2="300" y2="185" stroke="#6ee7b7" strokeWidth="1.5" strokeDasharray="4 3" />
        <rect x="60" y="150" width="60" height="24" rx="6" fill="#1d4ed8" />
        <rect x="140" y="150" width="120" height="8" rx="4" fill="#e2e8f0" />
        <rect x="140" y="165" width="80" height="8" rx="4" fill="#f1f5f9" />
        {/* Skilconomy S watermark */}
        <circle cx="200" cy="105" r="22" fill="#0066FF" opacity="0.15" />
        <text x="200" y="111" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0066FF" opacity="0.5" fontFamily="sans-serif">S</text>
      </svg>
      {/* Top-left badge */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200/80 px-2.5 py-1 text-[10px] font-bold text-[#0066FF] shadow-xs">
        <span>Technology</span>
      </div>
      {/* Top-right badge */}
      <div className="absolute top-3 right-3 rounded-full bg-[#0066FF] px-2.5 py-1 text-[10px] font-bold text-white shadow-xs">
        Latest Release
      </div>
    </div>
  );
}

export default function InsightsFeaturedSection() {
  return (
    <section className="relative w-full bg-white pt-10 pb-0 sm:pt-12">
      <Container className="relative z-10 max-w-6xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          {/* Section label row */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
              <span>Featured Insight</span>
            </div>
            <Link
              href="#articles"
              className="text-xs font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
            >
              Jump to Reference →
            </Link>
          </div>

          {/* Featured Card */}
          <motion.div
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="rounded-[28px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-lg shadow-slate-900/5 hover:shadow-xl hover:border-blue-200 transition-all duration-300"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Left: Thumbnail */}
              <div className="md:col-span-5">
                <FeaturedThumbnail />
              </div>

              {/* Right: Text Content */}
              <div className="md:col-span-7 space-y-4 text-left">
                {/* Meta row */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="rounded-full bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0066FF]">
                    First Page
                  </span>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    Latest Release
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 leading-snug">
                  Exploring architectural paradigms, engineering new technologies, and digital
                  capacity strategies designed to withstand enterprise scale and technological shifts.
                </h2>

                {/* Author Row */}
                <div className="flex items-center gap-3 pt-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-indigo-900 text-white text-xs font-black shrink-0">
                    MK
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Dr. Mary Koice [Sample]</p>
                    <p className="text-[11px] text-slate-400">October 26, 2026</p>
                  </div>
                </div>

                {/* Read Link */}
                <div>
                  <Link
                    href="#articles"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
