"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Activity, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

export default function LabsSkilemanSection() {
  return (
    <section id="skileman" className="relative w-full bg-white py-14 sm:py-20 border-t border-slate-100">
      <Container className="relative z-10 max-w-6xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-[32px] border border-slate-200/90 bg-white p-6 sm:p-10 shadow-lg shadow-slate-900/5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Text & Information */}
            <div className="lg:col-span-6 space-y-5 text-left">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0066FF] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-xs">
                  FLAGSHIP
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                  ACTIVE DEVELOPMENT
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  DATA &amp; AI PLATFORM
                </span>
              </div>

              {/* Title & Tagline */}
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                  Skileman
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-1">
                  Workforce competency mapping and developer productivity intelligence
                </p>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                Next-generation operating system for enterprise productivity, competency mapping,
                and talent allocation. Built as our flagship venture, connecting real-world engineering
                capability directly with commercial project delivery.
              </p>

              {/* Bullet Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0066FF] shrink-0" />
                  <span className="text-xs font-bold text-slate-800">
                    Real-time Competency Analytics
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0066FF] shrink-0" />
                  <span className="text-xs font-bold text-slate-800">
                    Adaptive Developer Workflows
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-3">
                <Link
                  href="/contact?subject=Skileman%20Inquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-7 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Explore Skileman</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Sleek Tech UI Mockup Container */}
            <div className="lg:col-span-6">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[#0F172A] border border-slate-800 p-5 shadow-2xl text-left font-mono"
              >
                {/* Window header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px] text-slate-400 font-sans font-semibold">
                    Skileman Platform Architecture
                  </span>
                  <span className="text-[10px] text-emerald-400 font-sans font-bold">
                    v1.4 Live
                  </span>
                </div>

                {/* 3 Metric Tiles inside terminal */}
                <div className="grid grid-cols-3 gap-2.5 mb-4">
                  <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-2.5 text-center">
                    <div className="flex justify-center mb-1">
                      <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                    </div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400">
                      Competency Graph
                    </span>
                    <span className="font-bold text-xs text-white">99.4% Match</span>
                  </div>
                  <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-2.5 text-center">
                    <div className="flex justify-center mb-1">
                      <Zap className="h-3.5 w-3.5 text-[#00E5FF]" />
                    </div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400">
                      Throughput
                    </span>
                    <span className="font-bold text-xs text-emerald-400">3.8x Faster</span>
                  </div>
                  <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-2.5 text-center">
                    <div className="flex justify-center mb-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
                    </div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400">
                      Verified Repos
                    </span>
                    <span className="font-bold text-xs text-white">100% Proven</span>
                  </div>
                </div>

                {/* Activity Telemetry Bar */}
                <div className="rounded-xl bg-slate-900/90 border border-slate-800/80 p-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-sans flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
                      Continuous Capability Mapping
                    </span>
                    <span className="text-cyan-300 font-bold">Active Engine</span>
                  </div>

                  {/* Simulated progress bars */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-sans">
                      <span>Fullstack Code Quality Index</span>
                      <span className="text-white">94/100</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full w-[94%]" />
                    </div>

                    <div className="flex justify-between text-[10px] text-slate-400 font-sans pt-1">
                      <span>System Architecture Verification</span>
                      <span className="text-white">98/100</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full w-[98%]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
