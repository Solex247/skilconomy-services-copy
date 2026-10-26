"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

export default function LabsShowcase() {
  return (
    <section className="relative w-full overflow-hidden bg-[#070B14] py-16 sm:py-24 text-white border-b border-slate-900">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION HEADER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl">
            {/* Emerald Eyebrow Badge */}
            <div className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 mb-4">
              SKILCONOMY LABS
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.08]">
              Ideas become projects.
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-400 font-normal">
              Our internal skunkworks incubator dedicated to exploratory
              architectures, open protocols, and applied cognitive tools.
            </p>
          </div>
        </motion.div>

        {/* ============================================================
            THREE LABS PROJECTS GRID
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch"
        >
          {/* ──────────────────────────────────────────────────────────
              PROJECT 01: NEXUSCORE OS
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] bg-[#0E1526]/80 border border-slate-800/80 p-7 sm:p-8 shadow-xl transition-colors duration-300 hover:border-slate-700"
          >
            <div>
              {/* Header row */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  PROJECT / 01
                </span>
                <span className="inline-flex items-center rounded-full bg-[#1E293B] border border-blue-500/30 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#60A5FA]">
                  Active Alpha
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="text-2xl font-extrabold text-white mb-1.5 tracking-tight">
                NexusCore OS
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#00E5FF] mb-4">
                DECENTRALIZED COMPUTE ENGINE
              </p>

              {/* Description */}
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-400 font-normal mb-6">
                Low-overhead task orchestration protocol designed for
                distributed edge instances with zero-trust validation.
              </p>

              {/* Metrics Widget */}
              <div className="rounded-2xl bg-[#090E1B] border border-slate-800/90 p-4 space-y-2 mb-6 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Nodes Connected:</span>
                  <span className="font-mono font-bold text-white">1,024</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Latency P99:</span>
                  <span className="font-mono font-bold text-white">4.1ms</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs pt-4 border-t border-slate-800/80">
              <span className="text-slate-400">Open Specifications</span>
              <Link
                href="/labs"
                className="text-[#00E5FF] hover:underline font-semibold"
              >
                Read Paper →
              </Link>
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              PROJECT 02: SYNAPSE ENGINE (STANDOUT VIBRANT CYAN)
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] bg-[#00E5FF] text-slate-950 p-7 sm:p-8 shadow-2xl shadow-cyan-500/20 lg:-my-2 transition-shadow duration-300 hover:shadow-cyan-400/30"
          >
            <div>
              {/* Header row */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900/80">
                  PROJECT / 02
                </span>
                <span className="inline-flex items-center rounded-full bg-slate-950 text-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  Prototyping
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="text-2xl sm:text-[26px] font-extrabold text-slate-950 mb-1.5 tracking-tight">
                Synapse Engine
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-900/90 mb-4">
                ADAPTIVE AI LEARNING MODEL
              </p>

              {/* Description */}
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-900/90 font-medium mb-6">
                Dynamic cognitive mapping that tailors software curriculum
                complexity dynamically to learner comprehension speeds.
              </p>

              {/* Metrics Widget */}
              <div className="rounded-2xl bg-[#00C4D9]/40 border border-slate-900/15 p-4 space-y-2 mb-6 text-xs text-slate-950">
                <div className="flex items-center justify-between">
                  <span className="text-slate-900/80 font-medium">
                    Adaptation Ratio:
                  </span>
                  <span className="font-mono font-bold">98.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-900/80 font-medium">
                    Retention Delta:
                  </span>
                  <span className="font-mono font-bold">+42% Boost</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs pt-4 border-t border-slate-900/15 font-semibold">
              <span className="text-slate-900">Integrated in Cohorts</span>
              <Link
                href="/labs"
                className="text-slate-950 font-bold hover:underline"
              >
                Explore Prototype →
              </Link>
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              PROJECT 03: AURA UI KIT
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] bg-[#0E1526]/80 border border-slate-800/80 p-7 sm:p-8 shadow-xl transition-colors duration-300 hover:border-slate-700"
          >
            <div>
              {/* Header row */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  PROJECT / 03
                </span>
                <span className="inline-flex items-center rounded-full bg-[#064E3B]/60 border border-emerald-500/30 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#34D399]">
                  Production Ready
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="text-2xl font-extrabold text-white mb-1.5 tracking-tight">
                Aura UI Kit
              </h3>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#00E5FF] mb-4">
                DESIGN SYSTEMS FRAMEWORK
              </p>

              {/* Description */}
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-400 font-normal mb-6">
                Accessible component foundation library built in Tailwind &amp;
                Radix with micro-animations and zero bundle bloat.
              </p>

              {/* Metrics Widget */}
              <div className="rounded-2xl bg-[#090E1B] border border-slate-800/90 p-4 space-y-2.5 mb-6 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">120+ Components</span>
                  <span className="text-slate-400">MIT License</span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-300">
                    Figma Tokens
                  </span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-300">
                    React 19
                  </span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs pt-4 border-t border-slate-800/80">
              <span className="text-slate-400">Repository Public</span>
              <Link
                href="/labs"
                className="text-[#00E5FF] hover:underline font-semibold"
              >
                View on GitHub →
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* ============================================================
            BOTTOM CENTER CTA BUTTON
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 text-center"
        >
          <Link
            href="/labs"
            className="inline-flex items-center justify-center rounded-full bg-[#1E293B] hover:bg-slate-700 text-white border border-slate-700 px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            EXPLORE ALL LABS INITIATIVES →
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
