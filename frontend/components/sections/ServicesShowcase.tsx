"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";

export default function ServicesShowcase() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-24 border-b border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION HEADER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="max-w-3xl"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center rounded-full bg-[#EBF3FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
            SERVICES
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
            Technology that moves ideas
            <br />
            forward.
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-500 font-normal max-w-2xl">
            We engineer high-performance platforms, modern software solutions,
            and production cloud infrastructure tailored to withstand massive
            scale.
          </p>
        </motion.div>

        {/* ============================================================
            MAIN CONTENT: CONSOLE (LEFT) + CAPABILITIES & CTAS (RIGHT)
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-12 sm:mt-16"
        >
          {/* ──────────────────────────────────────────────────────────
              LEFT: CLOUD CONSOLE WIDGET
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            className="lg:col-span-7 rounded-[28px] sm:rounded-[32px] bg-[#0B1120] p-6 sm:p-7 border border-slate-800/80 shadow-2xl shadow-slate-950/20"
          >
            {/* Console Top Header Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
              {/* Window dots */}
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
              </div>

              {/* URL */}
              <span className="font-mono text-xs text-slate-400 font-normal">
                cloud.console.skilconomy.io
              </span>

              {/* Status Badge */}
              <span className="inline-flex items-center rounded-md bg-[#10B981]/15 border border-[#10B981]/30 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#10B981] uppercase">
                HEALTHY
              </span>
            </div>

            {/* Console 3 Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-6">
              {/* Card 1: Modular Architecture */}
              <div className="rounded-2xl bg-[#151E33] border border-slate-800/80 p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-slate-400 mb-1 block">
                    Avg. Latency
                  </span>
                  <h4 className="text-sm sm:text-[15px] font-bold text-white leading-snug mb-3">
                    Modular
                    <br />
                    Architecture
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-[#10B981]">
                  Built for Scale
                </span>
              </div>

              {/* Card 2: Hands-on Training */}
              <div className="rounded-2xl bg-[#151E33] border border-slate-800/80 p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-slate-400 mb-1 block">
                    API Invocations
                  </span>
                  <h4 className="text-sm sm:text-[15px] font-bold text-white leading-snug mb-3">
                    Hands-on
                    <br />
                    Training
                  </h4>
                </div>
                <span className="text-[10px] font-bold text-[#A3E635]">
                  Project-First
                </span>
              </div>

              {/* Card 3: Research-Driven Labs */}
              <div className="rounded-2xl bg-[#151E33] border border-slate-800/80 p-4 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-slate-400 mb-1 block">
                    Test Coverage
                  </span>
                  <h4 className="text-sm sm:text-[15px] font-bold text-white leading-snug mb-3">
                    Research-Driven
                    <br />
                    Labs
                  </h4>
                </div>
                <span className="text-[10px] font-medium text-slate-400">
                  Exploratory
                </span>
              </div>
            </div>

            {/* Console Bottom Telemetry Bars */}
            <div className="rounded-2xl bg-[#131B2E] border border-slate-800/80 p-5 space-y-4">
              {/* Telemetry Bar 1 */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium mb-2">
                  <span className="text-slate-300">Dynamic Edge Routing</span>
                  <span className="text-slate-400 font-mono">Modular</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800/90 rounded-full overflow-hidden">
                  <div className="h-full w-[88%] rounded-full bg-[#0066FF]" />
                </div>
              </div>

              {/* Telemetry Bar 2 */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium mb-2">
                  <span className="text-slate-300">
                    Database Query Cache Ratio
                  </span>
                  <span className="text-slate-400 font-mono">Hands-on</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800/90 rounded-full overflow-hidden">
                  <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#00D2B4] via-[#00E5FF] to-[#00F0FF]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              RIGHT: CAPABILITIES LIST & CTA BUTTONS
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            {/* Item 1 */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                Full-Stack Digital Engineering
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                Next-generation web applications, API integrations, and robust
                microservices architected for resilience.
              </p>
            </div>

            <div className="my-5 h-px w-full bg-slate-100" />

            {/* Item 2 */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                Cloud Infrastructure &amp; DevOps
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                Automated CI/CD pipelines, container orchestration, Kubernetes
                setups, and multi-region deployment automation.
              </p>
            </div>

            <div className="my-5 h-px w-full bg-slate-100" />

            {/* Item 3 */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                Enterprise Design Systems
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                Accessible, responsive, and tokenized UI component systems that
                enable teams to ship unified digital products 4x faster.
              </p>
            </div>

            {/* Two Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {/* Primary Dark Button */}
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-white px-6 py-3.5 text-sm font-semibold shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View all Services</span>
                <span className="text-base" aria-hidden="true">→</span>
              </Link>

              {/* Outlined White Button */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-800 px-6 py-3.5 text-sm font-semibold shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Request Consultation</span>
                <span className="text-base" aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
