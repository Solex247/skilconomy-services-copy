"use client";

import * as React from "react";
import { CheckCircle2, Layout, BookOpen, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const VALUES = [
  {
    title: "Purposeful execution",
    description:
      "Every project and initiative must generate verified real-world value and measurable impact.",
    icon: CheckCircle2,
  },
  {
    title: "Thoughtful design",
    description:
      "Exceptional systems combine rigorous technical architecture with intuitive, human-centered aesthetics.",
    icon: Layout,
  },
  {
    title: "Practical learning",
    description:
      "Real engineering capability is built through hands-on code reviews, pull requests, and live deployment.",
    icon: BookOpen,
  },
  {
    title: "Continuous improvement",
    description:
      "Relentlessly iterating, refining codebases, and expanding our collective mastery.",
    icon: RefreshCw,
  },
];

export default function AboutValuesSection() {
  return (
    <section className="relative w-full bg-[#fcfcf7] py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-6xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="max-w-2xl mb-12 sm:mb-16 text-left"
        >
          <span className="inline-block rounded-full bg-blue-50 border border-blue-200/60 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
            CORE VALUES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
            What Guides Us
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
            Four foundational principles that govern our work and relationships.
          </p>
        </motion.div>

        {/* 4 Cards Row */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={val.title}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 min-h-[220px]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0066FF] mb-5 border border-blue-100">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-2.5">
                    {val.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
