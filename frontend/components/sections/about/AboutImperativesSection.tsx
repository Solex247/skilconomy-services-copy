"use client";

import * as React from "react";
import Link from "next/link";
import { Target, Compass, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

export default function AboutImperativesSection() {
  return (
    <section className="relative w-full bg-white py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-6xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-block rounded-full bg-blue-50 border border-blue-200/60 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
            GUIDING PRINCIPLES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
            Guiding Imperatives
          </h2>
        </motion.div>

        {/* 2 Imperative Cards */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Mission Card */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-7 sm:p-9 shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 text-left min-h-[260px]"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0066FF] mb-6 border border-blue-100">
                <Target className="h-5 w-5" />
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">
                Our Mission
              </h3>

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 mb-4">
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 font-medium">
                  To democratize digital enterprise value by building production-ready systems
                  and accelerating real-world technology practitioners.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
              >
                <span>Read mission manifesto</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={cardHoverMotion}
            className="flex flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-7 sm:p-9 shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 text-left min-h-[260px]"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#0066FF] mb-6 border border-blue-100">
                <Compass className="h-5 w-5" />
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">
                Our Vision
              </h3>

              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 mb-4">
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 font-medium">
                  To become the leading decentralized technology powerhouse connecting engineering
                  excellence, workforce enablement, and venture creation globally.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/labs"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
              >
                <span>Explore our strategic vision</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
