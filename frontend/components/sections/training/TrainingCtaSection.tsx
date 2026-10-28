
"use client";

import * as React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  buttonHoverMotion,
  defaultViewport,
} from "@/lib/motion";

interface TrainingCtaSectionProps {
  onOpenApplyModal?: () => void;
}

export default function TrainingCtaSection({
  onOpenApplyModal,
}: TrainingCtaSectionProps) {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#007BFF] via-[#0755D8] to-[#101A8C] py-20 text-center text-white sm:py-28 lg:py-32">
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-cyan-300/20 blur-[100px]" />

        <div className="absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-blue-300/20 blur-[120px]" />

        <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-indigo-400/30 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#07145D]/30 via-transparent to-white/[0.04]" />
      </div>

      {/* Decorative gradient rings */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 -z-10 h-72 w-72 rounded-full border border-white/10 sm:right-12 sm:h-96 sm:w-96"
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-10 top-10 h-4 w-4 rounded-full bg-cyan-200/70 shadow-[0_0_24px_rgba(103,232,249,0.8)]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 -z-10 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96"
        animate={{ rotate: -360 }}
        transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute right-8 top-16 h-3 w-3 rounded-full bg-blue-200/80 shadow-[0_0_20px_rgba(191,219,254,0.8)]" />
      </motion.div>

      <Container className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col items-center"
        >
          {/* Eyebrow badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-white shadow-lg shadow-blue-950/10 backdrop-blur-xl sm:text-xs">
            <Sparkles className="h-4 w-4 text-cyan-200" />
            <span>YOUR FUTURE STARTS HERE</span>
          </div>

          {/* Headline */}
          <h2 className="max-w-4xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your next chapter starts with{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-sky-100 to-white bg-clip-text text-transparent">
              what you build.
            </span>
          </h2>

          {/* Supporting text */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-blue-50/90 sm:text-base sm:leading-8 lg:text-lg">
            Build in-demand digital skills through practical projects,
            expert mentorship, and feedback that helps you turn your
            potential into real-world results.
          </p>

          {/* CTA */}
          <motion.div
            whileHover={buttonHoverMotion.whileHover}
            whileTap={buttonHoverMotion.whileTap}
            className="mt-9"
          >
            <button
              type="button"
              onClick={onOpenApplyModal}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#0755D8] shadow-xl shadow-blue-950/25 transition-all duration-300 hover:bg-cyan-50 hover:shadow-2xl hover:shadow-blue-950/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:px-9 sm:py-[18px] sm:text-base"
            >
              <span>Explore Training Opportunities</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Trust points */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-medium text-white/75 sm:gap-x-7 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-200" />
              Hands-on projects
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-200" />
              Expert mentorship
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-200" />
              Career-focused learning
            </span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
