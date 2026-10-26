"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, BookOpen, Layers, CheckCircle2 } from "lucide-react";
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

interface TrainingHeroSectionProps {
  onOpenApplyModal?: () => void;
}

export default function TrainingHeroSection({ onOpenApplyModal }: TrainingHeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-20 sm:pb-28 text-center">
      {/* Dynamic 3D Contour Wave Pattern Background - Exact same as Homepage & Services */}
      <HeroWaveBackground />

      {/* Smooth glowing white transition into the philosophy section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent via-white/50 to-white z-0"
      />

      <Container className="relative z-10 max-w-6xl">
        {/* Eyebrow Badge */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
            <span>SKILCONOMY ACADEMY</span>
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.12 }}
          className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto"
        >
          Build skills. Build projects.
          <br />
          Build what&apos;s next.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.24 }}
          className="mt-6 text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/90 font-normal max-w-2xl mx-auto"
        >
          Accelerate your practical engineering capabilities with project-led training,
          verified industry technology mentors, and hands-on production engineering practice.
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
              href="#programmes"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0066FF] hover:bg-slate-50 px-7 py-3.5 text-sm font-semibold shadow-lg shadow-blue-950/20 transition-colors"
            >
              <span>VIEW PROGRAMMES</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div whileHover={buttonHoverMotion.whileHover} whileTap={buttonHoverMotion.whileTap}>
            <button
              type="button"
              onClick={onOpenApplyModal}
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors"
            >
              <span>APPLY NOW</span>
              <Sparkles className="h-4 w-4 text-cyan-200" />
            </button>
          </motion.div>
        </motion.div>

        {/* ============================================================
            FEATURED COHORT HIGHLIGHT CARD CONTAINER (HERO BOTTOM)
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.48 }}
          className="mt-12 sm:mt-16 max-w-4xl mx-auto"
        >
          <div className="rounded-[28px] sm:rounded-[32px] bg-white p-5 sm:p-7 shadow-2xl shadow-blue-950/25 border border-white text-left">
            {/* Top Container Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-blue-50 border border-blue-200/60 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF]">
                  COHORT
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  January 2027 Cohort • Applications Open
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenApplyModal}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
              >
                <span>Apply now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 3 Colored Sub-Cards */}
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {/* Card 01: Blue Vibrant Card */}
              <motion.div
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="rounded-2xl bg-[#0066FF] p-5 sm:p-6 text-white flex flex-col justify-between shadow-md shadow-blue-600/20 min-h-[170px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black tracking-wider uppercase opacity-80">
                      01
                    </span>
                    <BookOpen className="h-4 w-4 opacity-75" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-white mb-1.5">
                    Structured Curriculum
                  </h3>
                </div>
                <p className="text-xs text-white/85 leading-relaxed font-normal">
                  Learn foundational through advanced modern engineering tracks.
                </p>
              </motion.div>

              {/* Card 02: Dark Blue-Teal Slate Card */}
              <motion.div
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="rounded-2xl bg-[#0B3954] p-5 sm:p-6 text-white flex flex-col justify-between shadow-md shadow-slate-900/15 min-h-[170px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black tracking-wider uppercase opacity-80">
                      02
                    </span>
                    <Layers className="h-4 w-4 opacity-75" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-white mb-1.5">
                    Build real, live projects
                  </h3>
                </div>
                <p className="text-xs text-white/85 leading-relaxed font-normal">
                  Collaborative repo commits, code reviews, and live production deployments.
                </p>
              </motion.div>

              {/* Card 03: Emerald Green Card */}
              <motion.div
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="rounded-2xl bg-[#10B981] p-5 sm:p-6 text-white flex flex-col justify-between shadow-md shadow-emerald-600/20 min-h-[170px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black tracking-wider uppercase opacity-80">
                      03
                    </span>
                    <CheckCircle2 className="h-4 w-4 opacity-75" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-white mb-1.5">
                    Career &amp; Industry
                  </h3>
                </div>
                <p className="text-xs text-white/85 leading-relaxed font-normal">
                  Direct mentorship, portfolio vetting, and referral opportunities.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
