"use client";

import * as React from "react";
import {
  Calendar,
  Clock,
  Laptop,
  Users,
  CreditCard,
  Award,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const COHORT_DETAILS = [
  {
    label: "START DATE",
    value: "18th January 2027",
    subtext: "Orientation kicks off online",
    icon: Calendar,
  },
  {
    label: "DURATION",
    value: "8-16 Weeks",
    subtext: "Paced for flexible completion",
    icon: Clock,
  },
  {
    label: "FORMAT",
    value: "Hybrid / Remote",
    subtext: "Live sessions + self-paced labs",
    icon: Laptop,
  },
  {
    label: "SCHEDULE",
    value: "Evenings & Weekends",
    subtext: "Designed for working professionals",
    icon: Users,
  },
  {
    label: "PRICING",
    value: "Flexible Options",
    subtext: "Installments & upfront discounts",
    icon: CreditCard,
  },
  {
    label: "CERTIFICATION",
    value: "Verified Credential",
    subtext: "Backed by industry projects",
    icon: Award,
  },
];

export default function TrainingCohortSection() {
  return (
    <section id="cohort-details" className="relative w-full bg-[#f1fffa] py-16 sm:py-24 border-t border-slate-100 ">
      <Container className="relative z-10 max-w-7xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mb-10 sm:mb-14"
        >
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200/70 px-3.5 py-1 text-[11px] font-extrabold capitalize tracking-wider text-emerald-700 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>NEXT COHORT</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
              January 2027 cohort
            </h2>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 bg-slate-50 border border-slate-200/80 px-4 py-2 rounded-full w-fit">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Admissions closing soon • Limited seats available</span>
            </div>
          </div>
        </motion.div>

        {/* 2x3 Grid of 6 Cohort Details Cards */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"
        >
          {COHORT_DETAILS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs hover:border-blue-200 hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-extrabold tracking-wider text-slate-400 capitalize">
                      {item.label}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full-lg bg-slate-50 text-slate-400">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="text-xl sm:text-[22px] font-bold text-slate-900 tracking-tight">
                    {item.value}
                  </div>
                </div>

                <div className="pt-3 mt-4 border-t border-slate-100 text-xs text-slate-500 font-normal">
                  {item.subtext}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
