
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

export default function LabsCtaSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#06B6D4] via-[#0875E1] to-[#172B8F] py-20 text-center text-white sm:py-28 lg:py-32">
      {/* Ambient cyan-blue atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-cyan-200/30 blur-[110px]" />

        <div className="absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-blue-300/25 blur-[120px]" />

        <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-indigo-400/25 blur-[110px]" />

        {/* Subtle dot texture */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Soft highlight */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071A5C]/25 via-transparent to-white/[0.08]" />
      </div>

      {/* Decorative orbital rings */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-72 w-72 rounded-full border border-white/15 sm:right-12 sm:h-96 sm:w-96"
        animate={{ rotate: 360 }}
        transition={{
          duration: 75,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="absolute left-10 top-12 h-3.5 w-3.5 rounded-full bg-cyan-100 shadow-[0_0_24px_rgba(207,250,254,0.9)]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 -z-10 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96"
        animate={{ rotate: -360 }}
        transition={{
          duration: 90,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="absolute right-8 top-16 h-3 w-3 rounded-full bg-sky-200 shadow-[0_0_20px_rgba(186,230,253,0.8)]" />
      </motion.div>

      <Container className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center"
        >
          {/* Eyebrow badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-white shadow-lg shadow-blue-950/10 backdrop-blur-xl sm:text-xs">
            <Sparkles className="h-4 w-4 text-cyan-100" />
            <span>BUILD WHAT COMES NEXT</span>
          </div>

          {/* Headline */}
          <h2 className="max-w-4xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let’s discuss{" "}
            <span className="bg-gradient-to-r from-cyan-100 via-white to-sky-200 bg-clip-text text-transparent">
              your next big idea.
            </span>
          </h2>

          {/* Supporting text */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8 lg:text-lg">
            Have an exploratory initiative, an R&amp;D inquiry, or an idea
            worth building together? Connect with our innovation team and
            let’s explore what’s possible.
          </p>

          {/* CTA button */}
          <motion.div
            whileHover={buttonHoverMotion.whileHover}
            whileTap={buttonHoverMotion.whileTap}
            className="mt-9"
          >
            <Link
              href="/contact?subject=Labs%20Partnership"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#0755C8] shadow-xl shadow-blue-950/25 transition-all duration-300 hover:bg-cyan-50 hover:shadow-2xl hover:shadow-blue-950/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:px-9 sm:py-[18px] sm:text-base"
            >
              <span>Partner with Labs</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Supporting microcopy */}
          <p className="mt-6 text-xs font-medium tracking-wide text-cyan-50/80 sm:text-sm">
            Research · Innovation · Strategic Partnerships
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
