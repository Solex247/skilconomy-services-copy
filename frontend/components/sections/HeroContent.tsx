"use client";

import * as React from "react";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/motion";

const heroBadgeVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
      delay: 0.1,
    },
  },
};

const heroHeadlineVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_OUT_EXPO,
      delay: 0.22,
    },
  },
};

const heroSubVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
      delay: 0.35,
    },
  },
};

const heroCtasVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
      delay: 0.45,
    },
  },
};

const cardsContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.55,
    },
  },
};

const cardItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
    },
  },
};

export default function HeroContent() {
  return (
    <div className="max-w-5xl mx-auto flex flex-col items-center">
      {/* Top Eyebrow Badge */}
      <motion.div
        variants={heroBadgeVariants}
        initial="hidden"
        animate="visible"
        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-md shadow-sm"
      >
        <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
        <span className="text-[11px] font-bold tracking-wider text-white uppercase">
          BUILD. LEARN. INNOVATE.
        </span>
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        variants={heroHeadlineVariants}
        initial="hidden"
        animate="visible"
        className="mt-3 text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto"
      >
        Building Digital Value
        <br />
        Through Technology,
        <br />
        Skills and Innovation.
      </motion.h1>

      {/* Sub-headline */}
      <motion.p
        variants={heroSubVariants}
        initial="hidden"
        animate="visible"
        className="mt-6 text-base sm:text-lg md:text-[19px] text-white/90 max-w-2xl mx-auto leading-relaxed font-normal"
      >
        Skilconomy brings digital services, practical skills development and
        technology innovation together in one growing ecosystem.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        variants={heroCtasVariants}
        initial="hidden"
        animate="visible"
        className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-4"
      >
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-slate-900 shadow-md transition-colors hover:bg-slate-50"
          >
            <span>Explore Services</span>
            <span className="text-base" aria-hidden="true">→</span>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/training"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/30 bg-[#0E5CE6]/85 px-7 py-3.5 text-[15px] font-semibold text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-[#0E5CE6]"
          >
            <span>Explore Training</span>
            <span className="text-base" aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Three-Card Showcase Layout in Hero */}
      <motion.div
        variants={cardsContainerVariants}
        initial="hidden"
        animate="visible"
        className="mt-14 sm:mt-18 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto text-left"
      >
        {/* Card 1: Digital Services */}
        <motion.div
          variants={cardItemVariants}
          whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
          whileTap={{ scale: 0.99 }}
          className="h-full"
        >
          <Link
            href="/services"
            className="group rounded-[24px] bg-white p-7 shadow-xl shadow-blue-950/10 flex flex-col justify-between min-h-[235px] h-full transition-shadow duration-200 hover:shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  DIGITAL SERVICES
                </span>
                <span className="inline-flex items-center rounded-full bg-[#E0F7F4] px-2.5 py-0.5 text-[11px] font-bold text-[#00897B]">
                  Built for Scale
                </span>
              </div>
              <h3 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 leading-tight mt-4 mb-3">
                Modular<br />Architecture
              </h3>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-1">
                Skills Development
              </p>
              <p className="text-xs text-slate-400 leading-normal">
                Scalable web platforms and cloud infrastructure
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Card 2: Training */}
        <motion.div
          variants={cardItemVariants}
          whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
          whileTap={{ scale: 0.99 }}
          className="h-full"
        >
          <Link
            href="/training"
            className="group rounded-[24px] bg-[#0066FF] border border-white/20 p-7 shadow-xl shadow-blue-950/20 text-white flex flex-col justify-between min-h-[235px] h-full relative transition-shadow duration-200 hover:shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                  TRAINING
                </span>
                <span className="h-2 w-2 rounded-full bg-white shadow-sm" aria-hidden="true" />
              </div>
              <h3 className="text-2xl sm:text-[26px] font-extrabold text-white leading-tight mt-4 mb-2">
                January 2027
              </h3>
            </div>
            <div>
              <p className="text-base font-semibold text-white mb-2">
                Applications open
              </p>
              <p className="text-xs text-blue-100/80 leading-normal">
                Project-first learning pathways
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Card 3: Innovation Labs */}
        <motion.div
          variants={cardItemVariants}
          whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
          whileTap={{ scale: 0.99 }}
          className="h-full"
        >
          <Link
            href="/labs"
            className="group rounded-[24px] bg-white/10 backdrop-blur-md border border-white/25 p-7 shadow-xl shadow-blue-950/10 text-white flex flex-col justify-between min-h-[235px] h-full transition-all duration-200 hover:shadow-2xl hover:bg-white/15"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                  INNOVATION LABS
                </span>
                <span className="inline-flex items-center rounded-full bg-white/15 border border-white/20 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  Research-Driven
                </span>
              </div>
              <h3 className="text-2xl sm:text-[26px] font-extrabold text-white leading-tight mt-4 mb-3">
                Explore Labs
              </h3>
            </div>
            <div>
              <p className="text-xs text-blue-100/80 leading-normal">
                Research and open-source projects
              </p>
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
