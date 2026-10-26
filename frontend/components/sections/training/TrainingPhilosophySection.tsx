"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

export default function TrainingPhilosophySection() {
  return (
    <section className="relative w-full bg-white pt-16 sm:pt-20 pb-16 sm:pb-20 text-center">
      <Container className="relative z-10 max-w-4xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200/70 px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>PRACTICAL METHODOLOGY</span>
          </div>

          {/* Main heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight text-slate-950 leading-[1.15] max-w-2xl">
            Learn with Purpose . Build with Practice .
          </h2>

          {/* Subtitle text */}
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600 font-normal max-w-2xl">
            From day one, you do not just study code syntax—you build and ship real products.
            Our cohorts operate like distributed software teams, pairing you with senior
            engineering practitioners who review your pull requests and guide your trajectory.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
