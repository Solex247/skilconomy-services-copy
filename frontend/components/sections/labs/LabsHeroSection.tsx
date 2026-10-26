"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Code2, GraduationCap, FlaskConical } from "lucide-react";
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

export default function LabsHeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-20 sm:pb-28 text-center">
      {/* Dynamic 3D Contour Wave Pattern Background - Exact same as Homepage & Services */}
      <HeroWaveBackground />

      {/* Smooth glowing white transition into the content section */}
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
            <span>SKILCONOMY LABS</span>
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
          Ideas Into Digital
          <br />
          Experiences.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.24 }}
          className="mt-6 text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/90 font-normal max-w-2xl mx-auto"
        >
          Skilconomy Labs is where the Skilconomy ecosystem focuses on exploring data
          and developing digital solutions.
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
              href="#ventures"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0066FF] hover:bg-slate-50 px-7 py-3.5 text-sm font-semibold shadow-lg shadow-blue-950/20 transition-colors"
            >
              <span>Explore ventures</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div whileHover={buttonHoverMotion.whileHover} whileTap={buttonHoverMotion.whileTap}>
            <Link
              href="#methodology"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors"
            >
              <span>Our methodology</span>
              <ArrowRight className="h-4 w-4 text-white/80" />
            </Link>
          </motion.div>
        </motion.div>

        {/* ============================================================
            FEATURED ECOSYSTEM CARD CONTAINER (HERO BOTTOM)
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.48 }}
          className="mt-12 sm:mt-16 max-w-3xl mx-auto"
        >
          <div className="rounded-[28px] sm:rounded-[32px] bg-white p-5 sm:p-6 shadow-2xl shadow-blue-950/25 border border-white text-left">
            {/* Top Container Header Strip */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>

              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                THREE FOUNDATION PILLARS • ONE ECOSYSTEM
              </span>

              <div className="w-8" />
            </div>

            {/* 3 Colored Sub-Cards */}
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 gap-3.5"
            >
              {/* Card 01: Warm Amber / Gold Card (Services) */}
              <motion.div
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="rounded-2xl bg-[#F6CE65] p-5 text-slate-900 flex flex-col justify-between shadow-sm min-h-[120px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Code2 className="h-4 w-4 text-slate-900" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                    &lt; / &gt;
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-slate-900">
                  Services
                </h3>
              </motion.div>

              {/* Card 02: Seafoam / Mint Card (Training) */}
              <motion.div
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="rounded-2xl bg-[#98F6D6] p-5 text-slate-900 flex flex-col justify-between shadow-sm min-h-[120px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <GraduationCap className="h-4 w-4 text-slate-900" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                    ACADEMY
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-slate-900">
                  Training
                </h3>
              </motion.div>

              {/* Card 03: Vibrant Royal Blue Card (Labs) */}
              <motion.div
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="rounded-2xl bg-[#1868E8] p-5 text-white flex flex-col justify-between shadow-sm min-h-[120px]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <FlaskConical className="h-4 w-4 text-white" />
                  <span className="text-xs font-black uppercase tracking-wider text-white/80">
                    VENTURES
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-white">
                  Labs
                </h3>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
