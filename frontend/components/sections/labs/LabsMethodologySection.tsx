"use client";

import { Compass, PenTool, Code2, Rocket } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Explore",
    description:
      "Identifying emerging trends, technologies and domain inefficiencies through continuous experimentation.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Design",
    description:
      "Prototyping architecture models, system designs, and user interaction paradigms with strict benchmarks.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Build",
    description:
      "Engineering resilient codebases, running performance stress tests, and developing core APIs.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Refine",
    description:
      "Packaging validated prototypes into enterprise software, open-source repositories, or dedicated venture spin-outs.",
    icon: Rocket,
  },
];

export default function LabsMethodologySection() {
  return (
    <section id="methodology" className="relative w-full bg-white py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* Soft Container Wrapper */}
        <div className="rounded-[32px] bg-[#EEF5FF]/60 border border-blue-100/80 p-6 sm:p-12">
          {/* Section Header */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="max-w-2xl mb-12 sm:mb-16 text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/70 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
              <span>EXPLORATION METHODOLOGY</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
              From exploration to refinement
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
              Our structured methodology for turning exploratory research into production-ready software solutions.
            </p>
          </motion.div>

          {/* 4 Steps Row */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {METHODOLOGY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  variants={staggerItemVariants}
                  whileHover={cardHoverMotion}
                  className="rounded-2xl border border-blue-100 bg-white p-6 shadow-xs flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#0066FF] border border-blue-100">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-black tracking-wider text-slate-300">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
