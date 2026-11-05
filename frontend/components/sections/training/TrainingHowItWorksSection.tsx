"use client";

import * as React from "react";
import {
  Compass,
  FileEdit,
  Rocket,
  Check,
  Info,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { SkilconomyLogo } from "@/components/layout/SkilconomyLogo";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const STEPS = [
  {
    step: "01",
    title: "Explore",
    description:
      "Browse programmes and choose a track that aligns with your current skill level and professional career goals.",
    icon: Compass,
    iconColor: "text-[#0066FF]",
    iconBg: "bg-blue-50 border-blue-100",
  },
  {
    step: "02",
    title: "Apply",
    description:
      "Submit your application and complete a short assessment. We evaluate commitment and passion to build.",
    icon: FileEdit,
    iconColor: "text-[#0066FF]",
    iconBg: "bg-blue-50 border-blue-100",
  },
  {
    step: "03",
    title: "Get Started",
    description:
      "Join your cohort, receive onboarding materials, meet your mentors and peers, and start shipping code.",
    icon: Rocket,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50 border-emerald-100",
  },
];

interface TrainingHowItWorksSectionProps {
  onOpenConsultation?: () => void;
}

export default function TrainingHowItWorksSection({
  onOpenConsultation,
}: TrainingHowItWorksSectionProps) {
  return (
    <section className="relative w-full bg-white py-16 sm:py-24 border-t border-slate-100 overflow-hidden">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION HEADER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-block rounded-full bg-blue-50 border border-blue-200/60 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
            OUR SIMPLE PROCESS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
            How It Works
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Simple, transparent steps to accelerate your learning and career.
          </p>
        </motion.div>

        {/* ============================================================
            CONNECTED PROCESS FLOW DIAGRAM
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative max-w-lg mx-auto mb-14 sm:mb-18 px-4"
        >
          <div className="flex items-center justify-between relative z-10">
            {/* Step 1 Node: Blue pill */}
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0066FF] text-white shadow-lg shadow-blue-500/25 ring-4 ring-white">
                <Compass className="h-6 w-6 stroke-[2]" />
              </div>
              <span className="mt-2.5 text-xs font-bold text-slate-800">Explore</span>
            </div>

            {/* Connecting curve 1 */}
            <div className="flex-1 mx-3 sm:mx-6 relative">
              <div className="h-0.5 w-full bg-gradient-to-r from-blue-300 via-cyan-400 to-blue-400 border-t-2 border-dashed border-blue-300" />
            </div>

            {/* Step 2 Node: Center Logo with green check badge */}
            <div className="flex flex-col items-center relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl shadow-blue-900/10 border-2 border-slate-100 ring-4 ring-white">
                <SkilconomyLogo size={28} className="h-7 w-7" />
              </div>
              <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </div>
              <span className="mt-2.5 text-xs font-bold text-slate-800">Apply</span>
            </div>

            {/* Connecting curve 2 */}
            <div className="flex-1 mx-3 sm:mx-6 relative">
              <div className="h-0.5 w-full bg-gradient-to-r from-blue-400 via-emerald-400 to-emerald-500 border-t-2 border-dashed border-emerald-300" />
            </div>

            {/* Step 3 Node: Green pill */}
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 ring-4 ring-white">
                <Rocket className="h-6 w-6 stroke-[2]" />
              </div>
              <span className="mt-2.5 text-xs font-bold text-slate-800">Get Started</span>
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            THREE STEP CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-7 sm:p-8 shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 min-h-[220px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${item.iconBg} ${item.iconColor}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-black tracking-wider text-slate-300">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2.5">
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

        {/* ============================================================
            BOTTOM CALLOUT INFO BANNER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-8 rounded-2xl bg-blue-50/70 border border-blue-200/70 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#0066FF]">
              <Info className="h-4 w-4" />
            </span>
            <p className="text-xs sm:text-sm font-medium text-slate-700">
              Need help deciding which programme is right for you? Talk to our admissions team for free guidance.
            </p>
          </div>

          <div className="shrink-0">
            {onOpenConsultation ? (
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
              >
                <span>Talk to Admissions</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <a
                href="#cohort-details"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
              >
                <span>Talk to Admissions</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
