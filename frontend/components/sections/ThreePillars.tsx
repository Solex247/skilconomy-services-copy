"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";

export default function ThreePillars() {
  return (
    <section className="relative w-full overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-24">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION HEADER
            Left: Eyebrow + Headline
            Right: Description paragraph
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-xl ">
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.14em] text-[#0066FF] sm:text-[13px] ">
              THREE FOUNDATION PILLARS
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl lg:text-[44px]">
              One connected engine for growth.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm font-normal leading-relaxed text-slate-500 sm:text-[15px]">
              Each pillar feeds into the next: services create real client
              challenges, training cultivates world-class builders, and labs
              pioneer future IP.
            </p>
          </div>
        </motion.div>

        {/* ============================================================
            THREE FOUNDATION CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 items-center gap-6 sm:gap-7 lg:grid-cols-3"
        >
          {/* ──────────────────────────────────────────────────────────
              CARD 1: SERVICES
             ────────────────────────────────────────────────────────── */}
          <motion.article
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="flex min-h-[490px] flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8"
          >
            <div>
              {/* Number Badge */}
              <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EBF3FF] text-[15px] font-bold text-[#0066FF]">
                01
              </div>

              {/* Overline & Heading */}
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                PILLAR ONE
              </span>
              <h3 className="mb-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
                Services
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-slate-500">
                Professional digital engineering, scalable web architectures,
                design systems, and cloud implementations.
              </p>
            </div>

            {/* Code Box Micro-Widget */}
            <div className="mt-8 rounded-2xl bg-[#0B1120] p-5 font-mono text-xs text-slate-300 shadow-inner">
              <div className="mb-3.5 flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  architecture.config.ts
                </span>
              </div>

              <div className="space-y-1.5 text-[12px] leading-relaxed">
                <div>
                  <span className="text-[#F43F5E]">export const</span>{" "}
                  <span className="text-[#38BDF8]">PlatformStack</span>{" "}
                  <span className="text-slate-400">= {"{"}</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">framework:</span>{" "}
                  <span className="text-[#34D399]">&apos;Next.js 15&apos;</span>
                  <span className="text-slate-400">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">throughput:</span>{" "}
                  <span className="text-[#34D399]">&apos;50k req/sec&apos;</span>
                  <span className="text-slate-400">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">sla:</span>{" "}
                  <span className="text-[#FBBF24]">0.9998</span>
                </div>
                <div className="text-slate-400">{"}"}</div>
              </div>
            </div>
          </motion.article>

          {/* ──────────────────────────────────────────────────────────
              CARD 2: TRAINING (FEATURED / COBALT BLUE)
             ────────────────────────────────────────────────────────── */}
          <motion.article
            variants={staggerItemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2, ease: "easeOut" } }}
            className="flex min-h-[520px] flex-col justify-between rounded-[28px] bg-[#0066FF] p-7 text-white shadow-xl shadow-blue-600/20 transition-shadow duration-300 hover:shadow-2xl sm:p-9 lg:-my-2"
          >
            <div>
              {/* Cohort Pill Badge */}
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-900 shadow-sm">
                  <span className="text-[10px]">★</span> JANUARY 2027 COHORT
                </span>
              </div>

              {/* Number Badge */}
              <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[15px] font-bold text-[#0066FF] shadow-sm">
                02
              </div>

              {/* Overline & Heading */}
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-blue-100/90">
                PILLAR TWO · APPLICATIONS OPEN
              </span>
              <h3 className="mb-3 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                Training
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-blue-50/90">
                Cohort-driven, project-first immersive programmes in modern
                fullstack software engineering and systems design.
              </p>
            </div>

            {/* Program Timeline Rows */}
            <div className="mt-8 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-medium text-white backdrop-blur-sm sm:text-[13px]">
                <span>Frontend Systems &amp; React</span>
                <span className="text-xs font-semibold text-white/95">
                  12 Weeks
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-medium text-white backdrop-blur-sm sm:text-[13px]">
                <span>Cloud &amp; Microservices</span>
                <span className="text-xs font-semibold text-white/95">
                  8 Weeks
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-medium text-white backdrop-blur-sm sm:text-[13px]">
                <span>AI Engineering &amp; LLMs</span>
                <span className="text-xs font-semibold text-white/95">
                  6 Weeks
                </span>
              </div>
            </div>
          </motion.article>

          {/* ──────────────────────────────────────────────────────────
              CARD 3: LABS
             ────────────────────────────────────────────────────────── */}
          <motion.article
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="flex min-h-[490px] flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8"
          >
            <div>
              {/* Number Badge */}
              <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F3FF] text-[15px] font-bold text-[#8B5CF6]">
                03
              </div>

              {/* Overline & Heading */}
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                PILLAR THREE
              </span>
              <h3 className="mb-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
                Labs
              </h3>

              {/* Description */}
              <p className="text-sm leading-relaxed text-slate-500">
                Technology research, open-source experiments, autonomous AI
                workers, and disruptive proprietary proofs-of-concept.
              </p>
            </div>

            {/* Console Terminal Micro-Widget */}
            <div className="mt-8 rounded-2xl bg-[#0B1120] p-5 text-xs shadow-inner">
              <div className="mb-3.5 flex items-center justify-between border-b border-slate-800/80 pb-3">
                <span className="font-mono text-[11px] text-purple-300/80">
                  labs.experimental.v2
                </span>
                <span className="rounded border border-purple-500/30 bg-[#2E1065] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-300">
                  RUNNING
                </span>
              </div>

              <div>
                <h4 className="mb-1.5 text-sm font-bold tracking-tight text-white">
                  Autonomous Agent Router
                </h4>
                <p className="text-xs leading-relaxed text-slate-400">
                  Benchmarking multi-modal agent latency across vector indices.
                </p>
              </div>
            </div>
          </motion.article>
        </motion.div>
      </Container>
    </section>
  );
}