
"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const pathways = [
  {
    number: "01",
    category: "SERVICES",
    title: "Build",
    description:
      "Commission enterprise web software, design systems, and cloud infrastructure.",
    link: "/services",
    linkText: "EXPLORE SERVICES",
  },
  {
    number: "02",
    category: "TRAINING",
    title: "Learn",
    description:
      "Join the January 2027 cohort. Practical, project-driven software development tracks.",
    link: "/training",
    linkText: "EXPLORE TRAINING",
  },
  {
    number: "03",
    category: "LABS",
    title: "Innovate",
    description:
      "Collaborate on emerging tech research, autonomous AI tools, and open source.",
    link: "/labs",
    linkText: "EXPLORE LABS",
  },
];

export default function ReadyToBuildCta() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#031124] via-[#0A4384] to-[#0D87E9] py-20 text-white sm:py-28 lg:py-32">
      {/* Deep blue ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse at 15% 15%, rgba(0,122,255,0.38), transparent 42%),
            radial-gradient(ellipse at 85% 75%, rgba(56,189,248,0.20), transparent 38%),
            radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.08), transparent 45%)
          `,
        }}
      />

      {/* Decorative glass orbs */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 -z-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl"
        animate={{ x: [0, 35, 0], y: [0, 25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl"
        animate={{ x: [0, -25, 0], y: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <Container className="relative z-10 max-w-7xl">
        {/* Section heading */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 shadow-lg shadow-blue-950/10 backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>

            <span className="text-[10px] font-bold capitalize tracking-[0.2em] text-blue-100 sm:text-xs">
              START YOUR JOURNEY
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl text-white">
            Ready to build, learn
            <br className="hidden sm:block" /> or{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-blue-100 to-white bg-clip-text text-transparent">
              explore?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-blue-100/80 sm:text-base sm:leading-8">
            Choose your pathway into the Skilconomy ecosystem.
            Build digital solutions, develop in-demand skills, or
            explore ideas shaping the future of technology.
          </p>
        </motion.div>

        {/* Glassmorphism pathway cards */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto mt-14 grid max-w-6xl grid-cols-1 items-stretch gap-5 sm:mt-16 md:grid-cols-3 md:gap-6"
        >
          {pathways.map((pathway, index) => (
            <motion.article
              key={pathway.number}
              variants={staggerItemVariants}
              whileHover={cardHoverMotion}
              className={`group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl border p-7 text-left backdrop-blur-2xl transition-colors duration-500 sm:p-8 ${index === 1
                ? "border-cyan-200/30 bg-gradient-to-br from-blue-400/20 via-white/[0.12] to-cyan-300/[0.08] shadow-xl shadow-blue-950/20"
                : "border-white/[0.16] bg-white/[0.06] shadow-lg shadow-blue-950/10 hover:border-blue-200/40 hover:bg-white/[0.11]"
                }`}
            >
              {/* Top glass highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />

              {/* Hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-300/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-[10px] font-bold capitalize tracking-[0.18em] text-blue-100/70 sm:text-[11px]">
                    PATH {pathway.number} / {pathway.category}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-xs font-semibold text-cyan-100 backdrop-blur-lg transition-all duration-300 group-hover:border-cyan-200/40 group-hover:bg-cyan-300/10 group-hover:text-white">
                    {pathway.number}
                  </span>
                </div>

                <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-[34px]">
                  {pathway.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-blue-100/75">
                  {pathway.description}
                </p>
              </div>

              <div className="relative mt-10 border-t border-white/10 pt-5">
                <Link
                  href={pathway.link}
                  className="inline-flex items-center gap-2 text-[10px] font-bold capitalize tracking-[0.15em] text-cyan-200 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A3B88] sm:text-[11px]"
                >
                  {pathway.linkText}

                  <motion.span
                    aria-hidden="true"
                    className="inline-block text-base"
                    whileHover={{ x: 4, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    ↗
                  </motion.span>
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom supporting statement */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-10 text-center text-xs tracking-wide text-blue-100/55 sm:mt-12 sm:text-sm"
        >
          One ecosystem. Multiple pathways. Shared progress.
        </motion.p>
      </Container>
    </section>
  );
}
