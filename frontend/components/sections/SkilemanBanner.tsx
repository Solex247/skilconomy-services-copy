"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

export default function SkilemanBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-14 sm:py-20 border-b border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#070C18] border border-slate-800/80 p-8 sm:p-12 lg:p-16 text-white shadow-2xl shadow-slate-950/20"
        >
          {/* Subtle ambient green & cyan radial background lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(circle at 45% 45%, rgba(34, 197, 94, 0.14) 0%, rgba(0, 229, 255, 0.12) 35%, transparent 65%)",
            }}
          />

          <div className="relative z-10 max-w-3xl">
            {/* Cyan Eyebrow Badge */}
            <div className="inline-block rounded-full bg-[#00E5FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-950 mb-5">
              SKILEMAN
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white leading-[1.1] max-w-2xl">
              Building toward a larger
              <br />
              digital economy.
            </h2>

            {/* Subtitle / Thesis */}
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-400 font-normal max-w-2xl">
              Skileman represents our strategic macro thesis: transforming
              skilled technical talent into self-sustaining software
              enterprises, decentralized digital equity, and sustainable career
              ecosystems across high-potential regions.
            </p>

            {/* Action Button & Slogan */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/labs"
                className="inline-flex items-center justify-center rounded-full bg-[#00E5FF] hover:bg-[#00D0E8] text-slate-950 px-6 py-3.5 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                DISCOVER SKILEMAN →
              </Link>

              <span className="text-xs sm:text-[13px] text-slate-400 font-medium">
                The macro blueprint for interconnected digital capital.
              </span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
