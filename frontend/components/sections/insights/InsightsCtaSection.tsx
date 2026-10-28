
"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  buttonHoverMotion,
  defaultViewport,
} from "@/lib/motion";

export default function InsightsCtaSection() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#2563EB] via-[#087FAD] to-[#047857] py-20 text-center text-white sm:py-28 lg:py-32">
      {/* Ambient blue-green glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-sky-300/25 blur-[110px]" />

        <div className="absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-emerald-300/25 blur-[120px]" />

        <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-teal-300/20 blur-[110px]" />

        {/* Subtle dot texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#063C3B]/25 via-transparent to-white/[0.06]" />
      </div>

      {/* Decorative waves */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        viewBox="0 0 1000 400"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,180 C200,100 430,280 650,150 C820,70 930,210 1000,160 L1000,400 L0,400 Z"
          fill="white"
        />
        <path
          d="M0,250 C220,190 400,320 670,220 C820,160 920,270 1000,220 L1000,400 L0,400 Z"
          fill="#6EE7B7"
        />
      </svg>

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
            <Sparkles className="h-4 w-4 text-emerald-200" />
            <span>EXPLORE SKILCONOMY</span>
          </div>

          {/* Headline */}
          <h2 className="max-w-4xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Keep{" "}
            <span className="bg-gradient-to-r from-sky-100 via-white to-emerald-200 bg-clip-text text-transparent">
              exploring.
            </span>
          </h2>

          {/* Supporting text */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/90 sm:text-base sm:leading-8 lg:text-lg">
            Explore our services, develop practical skills through training,
            and discover innovative projects across the Skilconomy ecosystem.
          </p>

          {/* Action buttons */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.div
              variants={staggerItemVariants}
              whileHover={buttonHoverMotion.whileHover}
              whileTap={buttonHoverMotion.whileTap}
            >
              <Link
                href="/services"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#1456B8] shadow-xl shadow-blue-950/20 transition-all duration-300 hover:bg-sky-50 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:px-8 sm:text-base"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <motion.div
              variants={staggerItemVariants}
              whileHover={buttonHoverMotion.whileHover}
              whileTap={buttonHoverMotion.whileTap}
            >
              <Link
                href="/training"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 bg-emerald-300 px-7 py-4 text-sm font-bold text-emerald-950 shadow-xl shadow-emerald-950/15 transition-all duration-300 hover:bg-emerald-200 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-100/50 sm:px-8 sm:text-base"
              >
                <span>Explore Training</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Supporting microcopy */}
          <p className="mt-7 text-xs font-medium tracking-wide text-emerald-50/80 sm:text-sm">
            Services · Training · Innovation
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
