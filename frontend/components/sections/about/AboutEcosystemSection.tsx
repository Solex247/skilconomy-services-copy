"use client";

import * as React from "react";
import Link from "next/link";
import { Code2, GraduationCap, FlaskConical, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const PILLARS = [
  {
    title: "Services",
    description:
      "Enterprise software engineering, cloud architecture, branding, and performance media.",
    icon: Code2,
    href: "/services",
  },
  {
    title: "Training",
    description:
      "Industry-standard, cohort-based tech programmes with real-world capstone software engineering.",
    icon: GraduationCap,
    href: "/training",
  },
  {
    title: "Labs",
    description:
      "Internal product venture studio, applied research, and specialized digital technology.",
    icon: FlaskConical,
    href: "/labs",
  },
];

export default function AboutEcosystemSection() {
  return (
    <section className="relative w-full bg-[#fafafa] py-16 sm:py-24 border-t border-slate-100">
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
            THREE FOUNDATION PILLARS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
            One ecosystem, three connected areas
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
            Each division powers and reinforces the others, creating an engine for business growth,
            verified capability, and technological exploration.
          </p>
        </motion.div>

        {/* 3 Pillars Row */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 min-h-[220px]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0066FF] mb-5 border border-blue-100">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
                    {p.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                    {p.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
                  >
                    <span>Explore {p.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Blueprint Link Banner */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-8 rounded-2xl bg-blue-50/70 border border-blue-200/70 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-800">
            <span className="h-2 w-2 rounded-full bg-[#0066FF]" />
            <span>Skilconomy Blueprint &amp; Operating Architecture</span>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
          >
            <span>Learn more about our model</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
