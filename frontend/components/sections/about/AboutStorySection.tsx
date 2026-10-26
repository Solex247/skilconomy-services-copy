"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { SkilconomyLogo } from "@/components/layout/SkilconomyLogo";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

export default function AboutStorySection() {
  return (
    <section className="relative w-full bg-white py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-6xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column: Story text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="inline-block rounded-full bg-blue-50 border border-blue-200/60 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF]">
              SKILCONOMY ECOSYSTEM
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
              Our story
            </h2>

            {/* Subheading pill container */}
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 max-w-lg">
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                Building sustainable digital infrastructure and talent.
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-normal">
              Skilconomy was founded to bridge the gap between technical capability and business
              execution. By operating across enterprise services, cohort-based talent acceleration,
              and applied technology labs, we create a continuous loop of learning, building, and value creation.
            </p>
          </div>

          {/* Right Column: Large Concentric Insignia Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative flex items-center justify-center">
              {/* Outer Orbit Rings */}
              <div className="absolute h-64 w-64 rounded-full border border-blue-100 animate-pulse" />
              <div className="absolute h-52 w-52 rounded-full border border-dashed border-blue-200" />
              <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-2xl shadow-blue-500/10 border-4 border-slate-50 ring-8 ring-blue-50/70">
                <SkilconomyLogo size={80} className="h-20 w-20" />
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
