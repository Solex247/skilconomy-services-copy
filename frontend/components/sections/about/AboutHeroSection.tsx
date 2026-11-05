"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import HeroWaveBackground from "@/components/layout/HeroWaveBackground";
import { fadeUpVariants } from "@/lib/motion";

export default function AboutHeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-20 sm:pb-28 text-center">
      {/* Dynamic 3D Contour Wave Pattern Background - Exact same as Homepage & Services */}
      <HeroWaveBackground />

      {/* Smooth glowing white transition into the content section */}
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
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
            <span>ABOUT SKILCONOMY</span>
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
          Technology With Purpose .
          <br />
          Innovation With Direction .
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.24 }}
          className="mt-6 text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/90 font-normal max-w-2xl mx-auto"
        >
          Skilconomy unifies digital services, practical industry training,
          and applied innovation into one connected digital ecosystem.
        </motion.p>
      </Container>
    </section>
  );
}
