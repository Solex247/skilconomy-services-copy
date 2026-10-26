"use client";

import * as React from "react";
import { Sparkles, Compass, Cpu } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const APPROACH_ITEMS = [
  {
    title: "Design",
    description:
      "Systems, brand architectures, and interfaces crafted for performance and exceptional user experiences.",
    icon: Sparkles,
  },
  {
    title: "Strategy",
    description:
      "Actionable roadmaps, business alignment, and technical roadmaps designed to achieve tangible business outcomes.",
    icon: Compass,
  },
  {
    title: "Problem-solving",
    description:
      "Engineering resilient, scalable software systems and custom algorithmic workflows for complex challenges.",
    icon: Cpu,
  },
];

export default function AboutApproachSection() {
  return (
    <section className="relative w-full bg-white py-16 sm:py-24 border-t border-slate-100">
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
            HOW WE DELIVER
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
            Our approach
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
            Three connected lenses through which we execute every venture and client engagement.
          </p>
        </motion.div>

        {/* 3 Approach Cards Row */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {APPROACH_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 min-h-[220px]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0066FF] mb-5 border border-blue-100">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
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
      </Container>
    </section>
  );
}
