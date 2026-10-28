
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
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#4F46E5] via-[#3048C7] to-[#101B64] py-20 text-center text-white sm:py-28 lg:py-32">
      {/* Ambient indigo-blue atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-indigo-300/25 blur-[110px]" />

        <div className="absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-blue-400/25 blur-[120px]" />

        <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-violet-400/20 blur-[110px]" />

        {/* Subtle dotted texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#090F3F]/35 via-transparent to-white/[0.06]" />
      </div>

      {/* Decorative orbital rings */}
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
        <div className="absolute left-10 top-12 h-3.5 w-3.5 rounded-full bg-indigo-100 shadow-[0_0_24px_rgba(224,231,255,0.9)]" />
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
        <div className="absolute right-8 top-16 h-3 w-3 rounded-full bg-blue-200 shadow-[0_0_20px_rgba(191,219,254,0.8)]" />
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
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-white shadow-lg shadow-indigo-950/10 backdrop-blur-xl sm:text-xs">
            <Sparkles className="h-4 w-4 text-indigo-200" />
            <span>YOUR NEXT CHAPTER STARTS HERE</span>
          </div>

          {/* Headline */}
          <h2 className="max-w-4xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s build{" "}
            <span className="bg-gradient-to-r from-indigo-100 via-white to-blue-200 bg-clip-text text-transparent">
              what comes next.
            </span>
          </h2>

          {/* Supporting text */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-indigo-50/90 sm:text-base sm:leading-8 lg:text-lg">
            Explore our services, partner with Labs, or join our next
            learning cohort. Whatever your ambition, there&apos;s a place
            for you in the Skilconomy ecosystem.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.div
              whileHover={buttonHoverMotion.whileHover}
              whileTap={buttonHoverMotion.whileTap}
            >
              <Link
                href="/services"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#3048C7] shadow-xl shadow-indigo-950/25 transition-all duration-300 hover:bg-indigo-50 hover:shadow-2xl hover:shadow-indigo-950/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:px-8 sm:text-base"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={buttonHoverMotion.whileHover}
              whileTap={buttonHoverMotion.whileTap}
            >
              <Link
                href="/contact"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/30 bg-white/[0.08] px-7 py-4 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-white/50 hover:bg-white/[0.16] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30 sm:px-8 sm:text-base"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4 text-indigo-100 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Supporting microcopy */}
          <p className="mt-7 text-xs font-medium tracking-wide text-indigo-100/75 sm:text-sm">
            Services · Training · Innovation
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
