
"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Sparkles, Send } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  defaultViewport,
  buttonHoverMotion,
} from "@/lib/motion";
import { PORTFOLIO_CONFIG } from "@/lib/data/portfolio-data";

export default function PortfolioClosingCta() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#2563EB] via-[#1749B5] to-[#9A3412] py-20 text-white sm:py-28 lg:py-32">
      {/* Ambient blue-orange atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-sky-300/25 blur-[110px]" />

        <div className="absolute -right-24 -top-20 h-[28rem] w-[28rem] rounded-full bg-orange-400/30 blur-[120px]" />

        <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-amber-300/20 blur-[110px]" />

        {/* Subtle dotted texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#172554]/35 via-transparent to-white/[0.06]" />
      </div>

      {/* Decorative orbital ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-72 w-72 rounded-full border border-white/10 sm:right-12 sm:h-96 sm:w-96"
        animate={{ rotate: 360 }}
        transition={{
          duration: 75,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="absolute left-10 top-12 h-3.5 w-3.5 rounded-full bg-orange-200 shadow-[0_0_24px_rgba(253,186,116,0.9)]" />
      </motion.div>

      <Container className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center space-y-6"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-extrabold tracking-[0.16em] text-white shadow-lg shadow-blue-950/10 backdrop-blur-xl sm:text-xs">
            <Sparkles className="h-4 w-4 text-orange-200" />
            <span>READY TO BUILD SOMETHING GREAT?</span>
          </div>

          {/* Heading */}
          <h2 className="max-w-4xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Have a project{" "}
            <span className="bg-gradient-to-r from-orange-200 via-amber-100 to-white bg-clip-text text-transparent">
              in mind?
            </span>
          </h2>

          {/* Supporting text */}
          <p className="mx-auto max-w-2xl text-sm leading-7 text-blue-50/90 sm:text-base sm:leading-8 lg:text-lg">
            Our engineering teams and solution architects are ready to
            evaluate your scope, define milestones, and help deliver
            high-impact digital solutions.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <motion.div
              whileHover={buttonHoverMotion.whileHover}
              whileTap={buttonHoverMotion.whileTap}
            >
              <Link
                href={PORTFOLIO_CONFIG.servicesHref}
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-extrabold text-[#1749B5] shadow-xl shadow-blue-950/25 transition-all duration-300 hover:bg-orange-50 hover:shadow-2xl hover:shadow-blue-950/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:px-8 sm:text-base"
              >
                <Send className="h-4 w-4" />
                <span>Request a Service</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={buttonHoverMotion.whileHover}
              whileTap={buttonHoverMotion.whileTap}
            >
              <Link
                href={PORTFOLIO_CONFIG.consultationHref}
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/30 bg-white/[0.08] px-7 py-4 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:border-orange-200/60 hover:bg-white/[0.16] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30 sm:px-8 sm:text-base"
              >
                <Calendar className="h-4 w-4 text-orange-200" />
                <span>Request a Consultation</span>
                <ArrowRight className="h-4 w-4 text-orange-100 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Supporting microcopy */}
          <p className="pt-2 text-xs font-medium tracking-wide text-orange-50/80 sm:text-sm">
            Strategy · Engineering · Digital Innovation
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
