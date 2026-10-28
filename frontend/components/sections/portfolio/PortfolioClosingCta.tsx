"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles, Send } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { PORTFOLIO_CONFIG } from "@/lib/data/portfolio-data";

export default function PortfolioClosingCta() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0B63E5] via-[#0957D1] to-[#0642A8] py-20 sm:py-28 text-white">
      {/* Ambient lighting highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(0, 229, 255, 0.25) 0%, transparent 65%)",
        }}
      />

      <Container className="relative z-10 max-w-4xl text-center">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="space-y-6"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1 text-[11px] font-extrabold capitalize tracking-widest text-white shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#00E5FF]" />
            ENGAGEMENT READINESS
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Have a project in mind?
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
            Our engineering teams and solution architects are ready to evaluate your scope, define
            milestones, and deliver high-impact digital systems.
          </p>

          {/* Action buttons (Linked to existing approved flows) */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={PORTFOLIO_CONFIG.servicesHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 text-[#0957D1] px-8 py-3.5 text-xs sm:text-sm font-extrabold capitalize tracking-wider shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              <span>Request a service</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href={PORTFOLIO_CONFIG.consultationHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white px-7 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Calendar className="h-4 w-4 text-[#00E5FF]" />
              <span>Request a consultation</span>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
