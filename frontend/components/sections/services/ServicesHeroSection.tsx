"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Code2, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import HeroWaveBackground from "@/components/layout/HeroWaveBackground";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  buttonHoverMotion,
} from "@/lib/motion";

export default function ServicesHeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-20 sm:pb-28 text-center">
      {/* Dynamic 3D Contour Wave Pattern Background - Exact same as Homepage */}
      <HeroWaveBackground />

      {/* Smooth glowing white transition into the catalogue section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-linear-to-b from-transparent via-white/50 to-white z-0"
      />

      <Container className="relative z-10 max-w-7xl">
        {/* Eyebrow Badge */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold capitalize tracking-wider text-white backdrop-blur-md shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
            <span>OUR SERVICES</span>
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.12 }}
          className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto"
        >
          Business growth, technology,
          <br />
          branding and media in one place
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.24 }}
          className="mt-6 text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/90 font-normal max-w-2xl mx-auto"
        >
          From enterprise software solutions and cloud infrastructure to full brand identity,
          media and growth systems. Transparent scopes, predictable timelines, and senior-led delivery.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.36 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.div whileHover={buttonHoverMotion.whileHover} whileTap={buttonHoverMotion.whileTap}>
            <Link
              href="#catalogue"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0066FF] hover:bg-slate-50 px-7 py-3.5 text-sm font-semibold shadow-lg shadow-blue-950/20 transition-colors"
            >
              <span>Request a Service</span>
              <ArrowDown className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div whileHover={buttonHoverMotion.whileHover} whileTap={buttonHoverMotion.whileTap}>
            <Link
              href="/services/consultation"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* ============================================================
            THREE HERO FEATURE CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-14 sm:mt-18 text-left max-w-5xl mx-auto items-stretch"
        >
          {/* ──────────────────────────────────────────────────────────
              CARD 01: SOLID WHITE CARD
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl shadow-blue-950/15 border border-white/80"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  Enterprise Software
                </h3>
                <span className="flex h-7 w-7 items-center justify-center rounded-full-lg bg-blue-50 text-[#0066FF]">
                  <Code2 className="h-4 w-4" />
                </span>
              </div>

              {/* Metric boxes row */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-slate-400">Scope</span>
                  <span className="font-bold text-xs text-slate-900">Custom</span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-slate-400">Speed</span>
                  <span className="font-bold text-xs text-slate-900">Agile</span>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-slate-400">SLA</span>
                  <span className="font-bold text-xs text-[#0066FF]">99.9%</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
              Production-ready web &amp; cloud architectures with zero-compromise code quality.
            </p>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              CARD 02: TRANSLUCENT CYAN GLASS CARD
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[24px] bg-[#00E5FF]/20 border border-cyan-300/40 p-6 sm:p-7 text-white backdrop-blur-md shadow-xl shadow-cyan-950/20"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Brand &amp; Digital Product
                </h3>
                <span className="flex h-7 w-7 items-center justify-center rounded-full-lg bg-white/20 text-white">
                  <Sparkles className="h-4 w-4 text-cyan-200" />
                </span>
              </div>

              {/* Metric boxes row */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-white/70">Design</span>
                  <span className="font-bold text-xs text-white">Tokens</span>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-white/70">UX/UI</span>
                  <span className="font-bold text-xs text-cyan-200">Tier-1</span>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-white/70">Assets</span>
                  <span className="font-bold text-xs text-white">Full</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-white/80 leading-relaxed pt-2 border-t border-white/15">
              Comprehensive brand design systems, high-converting UX and identity guidelines.
            </p>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              CARD 03: VIBRANT TRANSLUCENT CYAN GLASS CARD
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[24px] bg-[#00D4F0]/30 border border-cyan-200/50 p-6 sm:p-7 text-white backdrop-blur-md shadow-xl shadow-cyan-950/20"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Media &amp; Performance
                </h3>
                <span className="flex h-7 w-7 items-center justify-center rounded-full-lg bg-white/20 text-white">
                  <TrendingUp className="h-4 w-4 text-cyan-100" />
                </span>
              </div>

              {/* Metric boxes row */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-white/70">Growth</span>
                  <span className="font-bold text-xs text-white">Targeted</span>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-white/70">Media</span>
                  <span className="font-bold text-xs text-white">Video</span>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/15 p-2.5 text-center">
                  <span className="block text-[10px] capitalize font-bold text-white/70">ROI</span>
                  <span className="font-bold text-xs text-cyan-200">Tracked</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-white/80 leading-relaxed pt-2 border-t border-white/15">
              High-impact commercial media campaigns, video production and acquisition engines.
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
