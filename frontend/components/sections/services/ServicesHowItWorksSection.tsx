"use client";

import * as React from "react";
import {
  Compass,
  FileEdit,
  CheckCircle2,
  Rocket,
  ChevronRight,
  FileText,
  Check,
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
      "Browse services, packages, and capabilities to find the right fit for your business stage.",
    icon: Compass,
    iconBg: "bg-blue-50 text-[#0066FF]",
    isHighlighted: false,
  },
  {
    step: "02",
    title: "Tell Us What You Need",
    description:
      "Submit a brief with your requirements, goals, timeline and budget or request a custom proposal.",
    icon: FileEdit,
    iconBg: "bg-emerald-50 text-emerald-600",
    isHighlighted: true,
  },
  {
    step: "03",
    title: "We Review",
    description:
      "Our team reviews your scope, aligns senior talent, and provides a clear milestone schedule.",
    icon: CheckCircle2,
    iconBg: "bg-purple-50 text-purple-600",
    isHighlighted: false,
  },
  {
    step: "04",
    title: "Get Started",
    description:
      "We kick off execution with sprint milestones and transparent communication throughout.",
    icon: Rocket,
    iconBg: "bg-blue-50 text-[#0066FF]",
    isHighlighted: false,
  },
];

export default function ServicesHowItWorksSection() {
  return (
    <section className="relative w-full bg-[#fcfcf7] py-16 sm:py-24 border-b border-slate-100 overflow-hidden">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            HEADER BLOCK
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

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
            How It Works
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            A transparent step-by-step path from your initial idea to full deployment and ongoing support.
          </p>
        </motion.div>

        {/* ============================================================
            CONNECTED FLOW NODES DIAGRAM
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative max-w-xl mx-auto mb-14 sm:mb-20 px-4"
        >
          <div className="flex items-center justify-between relative z-10">
            {/* Node 1: Brief / Idea */}
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0066FF] text-white shadow-lg shadow-blue-500/25">
                <FileText className="h-6 w-6" />
              </div>
              <span className="mt-2 text-xs font-bold text-slate-700">Brief / Idea</span>
            </div>

            {/* Connecting curve 1 */}
            <div className="flex-1 mx-3 sm:mx-6 flex items-center justify-center relative">
              <div className="w-full border-t-2 border-dashed border-blue-200" />
              <span className="absolute -top-2.5 h-5 w-5 rounded-full bg-blue-100 flex items-center justify-center text-[10px] text-[#0066FF] font-bold">
                →
              </span>
            </div>

            {/* Node 2: Center Skilconomy Platform */}
            <div className="flex flex-col items-center relative">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white border border-blue-200/80 shadow-xl shadow-blue-500/10 p-3">
                <SkilconomyLogo className="h-9 w-9 text-[#0066FF]" />
                {/* Small check badge */}
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xs">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
              </div>
              <span className="mt-2 text-xs font-bold text-[#0066FF]">Skilconomy</span>
            </div>

            {/* Connecting curve 2 */}
            <div className="flex-1 mx-3 sm:mx-6 flex items-center justify-center relative">
              <div className="w-full border-t-2 border-dashed border-emerald-200" />
              <span className="absolute -top-2.5 h-5 w-5 rounded-full bg-emerald-100 flex items-center justify-center text-[10px] text-emerald-600 font-bold">
                →
              </span>
            </div>

            {/* Node 3: Live Deployment */}
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/25">
                <Rocket className="h-6 w-6" />
              </div>
              <span className="mt-2 text-xs font-bold text-slate-700">Live Deployment</span>
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            FOUR HORIZONTAL STEP CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
        >
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              variants={staggerItemVariants}
              whileHover={cardHoverMotion}
              className={`relative flex flex-col justify-between rounded-[26px] p-7 transition-all duration-300 ${step.isHighlighted
                  ? "bg-white border-2 border-blue-200 shadow-xl shadow-blue-500/10 ring-4 ring-blue-50/60"
                  : "bg-white border border-slate-200/80 shadow-xs hover:shadow-md"
                }`}
            >
              <div>
                {/* Icon & Step Number */}
                <div className="flex items-center justify-between mb-5">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${step.iconBg}`}>
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`font-mono text-xs font-extrabold ${step.isHighlighted ? "text-emerald-600" : "text-slate-400"
                      }`}
                  >
                    {step.step}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-950 tracking-tight mb-2.5">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 font-normal">
                  {step.description}
                </p>
              </div>

              {/* Step indicator footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                <span>Phase {step.step}</span>
                {idx < STEPS.length - 1 && (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-300 hidden lg:block" />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
