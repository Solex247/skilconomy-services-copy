"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import HeroWaveBackground from "@/components/layout/HeroWaveBackground";
import {
  fadeUpVariants,
  buttonHoverMotion,
} from "@/lib/motion";
import { PORTFOLIO_CONFIG } from "@/lib/data/portfolio-data";

export default function PortfolioHeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-20 sm:pb-28 text-center">
      {/* Dynamic 3D Contour Wave Pattern Background — Standard across platform */}
      <HeroWaveBackground />

      {/* Smooth glowing white transition into the catalogue section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent via-white/50 to-white z-0"
      />

      <Container className="relative z-10 max-w-5xl">
        {/* Eyebrow Badge */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-4"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold capitalize tracking-wider text-white backdrop-blur-md shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
            <span>CLIENT ARCHIVE &amp; CASE STUDIES</span>
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.12 }}
          className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto"
        >
          Selected Client Work
          <br />
          &amp; Case Studies.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.24 }}
          className="mt-6 text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/90 font-normal max-w-2xl mx-auto"
        >
          A curated record of client systems, engineering architecture, and digital identity
          initiatives engineered through Skilconomy Services.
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
              href={PORTFOLIO_CONFIG.consultationHref}
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0066FF] hover:bg-slate-50 px-7 py-3.5 text-sm font-semibold shadow-lg shadow-blue-950/20 transition-colors"
            >
              <Calendar className="h-4 w-4" />
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div whileHover={buttonHoverMotion.whileHover} whileTap={buttonHoverMotion.whileTap}>
            <Link
              href={PORTFOLIO_CONFIG.servicesHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors"
            >
              <Sparkles className="h-4 w-4 text-cyan-200" />
              <span>Explore Services</span>
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
