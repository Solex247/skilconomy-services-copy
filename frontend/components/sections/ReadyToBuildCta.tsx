"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

export default function ReadyToBuildCta() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#1868E8] via-[#105CE0] to-[#0A4CC0] py-20 sm:py-28 text-white">
      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.15) 0%, transparent 60%)",
        }}
      />

      <Container className="relative z-10 max-w-7xl text-center">
        {/* ============================================================
            SECTION HEADER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="max-w-3xl mx-auto"
        >
          {/* Eyebrow Badge */}
          <div className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white mb-6 backdrop-blur-sm">
            START YOUR JOURNEY
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.08]">
            Ready to build, learn or
            <br />
            explore?
          </h2>

          {/* Subtitle */}
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/85 font-normal max-w-xl mx-auto">
            Choose your pathway into the Skilconomy ecosystem today.
            <br className="hidden sm:inline" />
            Partner on a project, join the upcoming cohort, or pilot Labs
            research.
          </p>
        </motion.div>

        {/* ============================================================
            THREE PATHWAY CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 mt-12 sm:mt-16 max-w-5xl mx-auto items-stretch"
        >
          {/* ──────────────────────────────────────────────────────────
              PATH 01 / SERVICES (BUILD)
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] border border-white/20 bg-white/10 backdrop-blur-md p-7 sm:p-8 min-h-[260px] text-left transition-colors duration-300 hover:bg-white/15"
          >
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-white/80 block mb-3">
                PATH 01 / SERVICES
              </span>

              <h3 className="text-2xl sm:text-[26px] font-bold text-white mb-2">
                Build
              </h3>

              <p className="text-xs sm:text-[13px] leading-relaxed text-white/80 font-normal mb-8">
                Commission enterprise web software, design systems, and cloud
                infrastructure.
              </p>
            </div>

            <div>
              <Link
                href="/services"
                className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 hover:text-white transition-colors"
              >
                EXPLORE SERVICES →
              </Link>
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              PATH 02 / TRAINING (LEARN - STANDOUT VIBRANT CYAN CARD)
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] bg-[#00E5FF] text-slate-950 p-7 sm:p-8 min-h-[260px] text-left shadow-2xl shadow-cyan-500/25 lg:-my-2 transition-shadow duration-300 hover:shadow-cyan-400/35"
          >
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900/80 block mb-3">
                PATH 02 / TRAINING
              </span>

              <h3 className="text-2xl sm:text-[26px] font-bold text-slate-950 mb-2">
                Learn
              </h3>

              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-900/90 font-medium mb-8">
                Join the January 2027 cohort. Practical, project-driven software
                development tracks.
              </p>
            </div>

            <div>
              <Link
                href="/training"
                className="text-xs font-extrabold uppercase tracking-wider text-slate-950 font-bold hover:underline"
              >
                EXPLORE TRAINING →
              </Link>
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              PATH 03 / LABS (INNOVATE)
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] border border-white/20 bg-white/10 backdrop-blur-md p-7 sm:p-8 min-h-[260px] text-left transition-colors duration-300 hover:bg-white/15"
          >
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-white/80 block mb-3">
                PATH 03 / LABS
              </span>

              <h3 className="text-2xl sm:text-[26px] font-bold text-white mb-2">
                Innovate
              </h3>

              <p className="text-xs sm:text-[13px] leading-relaxed text-white/80 font-normal mb-8">
                Collaborate on emerging tech research, autonomous AI tools, and
                open source.
              </p>
            </div>

            <div>
              <Link
                href="/labs"
                className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 hover:text-white transition-colors"
              >
                EXPLORE LABS →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
