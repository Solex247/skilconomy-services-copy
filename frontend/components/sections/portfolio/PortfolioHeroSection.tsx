"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { PORTFOLIO_CONFIG } from "@/lib/data/portfolio-data";

export default function PortfolioHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#0B1329] to-[#070C18] pt-32 pb-16 sm:pt-40 sm:pb-20 text-white border-b border-slate-800/80">
      {/* Background ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 25%, rgba(0, 102, 255, 0.22) 0%, transparent 60%)",
        }}
      />

      <Container className="relative z-10 max-w-5xl text-center">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center"
        >
          {/* Eyebrow badge */}
          <div className="flex items-center gap-2 rounded-full bg-blue-950/80 border border-blue-500/30 px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-cyan-300 mb-6">
            <Briefcase className="h-3 w-3" />
            SKILCONOMY SERVICES CLIENT ARCHIVE
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl">
            Our work
          </h1>

          <div className="mt-2">
            <span className="text-xs font-mono text-cyan-400/80 bg-cyan-950/40 border border-cyan-800/40 rounded-md px-3 py-1 inline-block">
              [PENDING: final approved headline]
            </span>
          </div>

          {/* Supporting sentence with pending marker */}
          <div className="mt-5 max-w-2xl space-y-2">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              A curated record of client systems, engineering architecture, and digital identity
              initiatives engineered through Skilconomy Services.
            </p>
            <p className="text-xs font-mono text-slate-400 bg-slate-900/60 border border-slate-800 rounded-md px-3 py-1 inline-block">
              [PENDING: approved portfolio introduction]
            </p>
          </div>

          {/* Primary CTA: Request a consultation (No statistics, no logo walls, no unverified claims) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={PORTFOLIO_CONFIG.consultationHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-8 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="h-4 w-4" />
              <span>Request a consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href={PORTFOLIO_CONFIG.servicesHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white px-7 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore services catalogue</span>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
