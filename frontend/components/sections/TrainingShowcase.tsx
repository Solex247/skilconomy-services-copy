"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";

const TRAINING_TRACKS = [
  {
    badge: "JANUARY 2027 COHORT",
    title: "Modern Fullstack Engineering",
    description:
      "React 19, TypeScript, Node runtime, GraphQL, and high-performance serverless stacks.",
    tag: "Applications open",
  },
  {
    badge: "TRACK 02",
    title: "Product & Systems Design",
    description:
      "Design tokens, interactive prototyping, micro-interactions, accessibility and user research.",
    tag: "10-week studio",
  },
  {
    badge: "TRACK 03",
    title: "Cloud & DevOps Engineering",
    description:
      "Docker, Kubernetes, AWS infrastructure as code, automated continuous deployment.",
    tag: "12-week lab",
  },
  {
    badge: "TRACK 04",
    title: "Applied AI & Agent Workflows",
    description:
      "Vector databases, Retrieval-Augmented Generation (RAG), and production LLM integration.",
    tag: "8-week sprint",
  },
];

export default function TrainingShowcase() {
  return (
    <section className="relative w-full overflow-hidden bg-cyan-50 py-16 sm:py-24 border-b border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION HEADER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl">
            {/* Cyan Eyebrow Badge */}
            <div className="inline-flex items-center rounded-full bg-cyan-200 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-950 mb-4">
              TRAINING / JANUARY 2027
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
              Build skills that keep you moving
              <br />
              forward.
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-500 font-normal">
              Rigorous, real-world development curriculums built by senior
              practitioners for future-facing builders.
            </p>
          </div>
        </motion.div>

        {/* ============================================================
            FOUR TRACK CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {TRAINING_TRACKS.map((track, idx) => (
            <motion.div
              key={idx}
              variants={staggerItemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
              className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-xs transition-shadow duration-300 hover:shadow-lg min-h-[260px]"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF] block mb-2.5">
                  {track.badge}
                </span>

                <h3 className="text-lg font-bold tracking-tight text-slate-900 leading-snug mb-2.5">
                  {track.title}
                </h3>

                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal mb-6">
                  {track.description}
                </p>
              </div>

              <div>
                <span className="inline-block rounded-md bg-slate-50 border border-slate-200/80 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                  {track.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ============================================================
            COHORT ADMISSIONS BANNER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-10 sm:mt-12 rounded-[24px] sm:rounded-[28px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          {/* Left Block: Icon + Texts */}
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00E5FF] text-slate-950 shrink-0 shadow-xs">
              <BookOpen className="h-5 w-5 stroke-[2.2]" />
            </div>

            <div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                January 2027 Cohort Admissions are Open
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
                Applications are now open for the January 2027 cohort.
              </p>
            </div>
          </div>

          {/* Right Block: CTA Button */}
          <div className="shrink-0">
            <Link
              href="/training"
              className="inline-flex items-center justify-center rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              APPLY FOR JANUARY 2027 →
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
