"use client";

import * as React from "react";
import { motion } from "motion/react";
import { fadeInVariants, defaultViewport } from "@/lib/motion";

const ECOSYSTEM_LABELS = [
  "Digital Services",
  "Skills Development",
  "Innovation & Labs",
  "Technology Ecosystem",
];

export default function MarqueeTextSlider() {
  return (
    <section
      aria-label="Skilconomy ecosystem capabilities"
      className="relative w-full overflow-hidden border-y border-slate-200 bg-[#fdfdfd]"
    >
      <motion.div
        variants={fadeInVariants}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="mx-auto grid min-h-[100px] w-full max-w-[1600px] grid-cols-2 items-center gap-y-6 px-5 py-7 sm:grid-cols-4 sm:gap-4 sm:px-8 lg:min-h-[132px] lg:px-12"
      >
        {ECOSYSTEM_LABELS.map((label) => (
          <div
            key={label}
            className="flex items-center justify-center text-center"
          >
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[-0.02em] text-slate-500 sm:text-xs md:text-sm">
              {label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}