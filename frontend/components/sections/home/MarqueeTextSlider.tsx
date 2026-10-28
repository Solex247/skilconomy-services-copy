
"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

const ECOSYSTEM_LABELS = [
  "Digital Services",
  "Skills Development",
  "Innovation & Labs",
  "Technology Ecosystem",
];

export default function MarqueeTextSlider() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Skilconomy ecosystem capabilities"
      className="relative w-full overflow-hidden border-y border-blue-100/80 bg-gradient-to-r from-white via-[#F0F7FF] to-white"
    >
      {/* Subtle ambient blue lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0,122,255,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex min-h-[100px] items-center overflow-hidden py-7 lg:min-h-[132px]">
        <motion.div
          className="flex w-max shrink-0 items-center"
          animate={
            shouldReduceMotion
              ? { x: 0 }
              : { x: ["0%", "-50%"] }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                duration: 24,
                ease: "linear",
                repeat: Infinity,
              }
          }
        >
          {[...ECOSYSTEM_LABELS, ...ECOSYSTEM_LABELS].map(
            (label, index) => (
              <div
                key={`${label}-${index}`}
                className="flex shrink-0 items-center gap-6 px-8 sm:gap-10 sm:px-12 lg:px-16"
              >
                <span className="whitespace-nowrap text-[18px] font-semibold capitalize tracking-wide text-slate-600 transition-colors duration-300 sm:text-[18px]">
                  {label}
                </span>

                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#007AFF] shadow-sm shadow-blue-500/30"
                />
              </div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
