"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  buttonHoverMotion,
  defaultViewport,
} from "@/lib/motion";

export default function AboutCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0868D8] via-[#0755D8] to-[#0016A8] py-20 sm:py-28 text-white text-center">
      {/* Ambient background glow and radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.22) 0%, transparent 65%)",
        }}
      />

      {/* Decorative subtle background waves */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        viewBox="0 0 1000 400"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,200 C250,120 450,280 700,160 C850,90 950,220 1000,180 L1000,400 L0,400 Z"
          fill="rgba(255,255,255,0.12)"
        />
        <path
          d="M0,260 C200,210 400,310 650,230 C800,170 920,270 1000,240 L1000,400 L0,400 Z"
          fill="rgba(0,229,255,0.08)"
        />
      </svg>

      <Container className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center"
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white mb-6 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan-200" />
            <span>CONTINUE WITH US</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl">
            Let&apos;s Build What Comes Next.
          </h2>

          {/* Subtitle */}
          <p className="mt-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/90 font-normal max-w-2xl mx-auto">
            Explore our services, partner with Labs, or join the next learning cohort.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.div whileHover={buttonHoverMotion.whileHover} whileTap={buttonHoverMotion.whileTap}>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#0066FF] hover:bg-slate-50 px-8 py-3.5 text-sm font-bold shadow-2xl shadow-blue-950/30 transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={buttonHoverMotion.whileHover} whileTap={buttonHoverMotion.whileTap}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 text-white px-8 py-3.5 text-sm font-semibold backdrop-blur-md transition-colors"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4 text-white/80" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
