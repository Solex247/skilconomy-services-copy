"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const INSIGHTS = [
  {
    category: "APPRENTICESHIP",
    readTime: "5 min read",
    title: "The Evolution of Digital Apprenticeship in 2027",
    excerpt:
      "Why traditional degree frameworks are losing ground to verified codebase contributions and live-stack immersion.",
    highlighted: false,
  },
  {
    category: "ARCHITECTURE",
    readTime: "8 min read",
    title: "Architecting Scalable Micro-Frontends for High-Growth Startups",
    excerpt:
      "Balancing team independence and shared design tokens without incurring runtime performance penalties.",
    highlighted: true,
  },
  {
    category: "INNOVATION",
    readTime: "6 min read",
    title: "How Labs Drive Real Commercial Value in Emerging Markets",
    excerpt:
      "Treating prototypes as accelerated customer feedback mechanisms rather than purely academic exploratory exercises.",
    highlighted: false,
  },
];

export default function InsightsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-24 border-b border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION HEADER (CENTERED)
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-block rounded-full bg-slate-100 border border-slate-200/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-4">
            INSIGHTS &amp; UPDATES
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
            Ideas, progress and perspectives.
          </h2>

          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-500 font-normal">
            Articles, research syntheses, and technical writeups from our
            engineering fellows and lab directors.
          </p>
        </motion.div>

        {/* ============================================================
            THREE INSIGHT CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch"
        >
          {INSIGHTS.map((item, idx) => (
            <motion.article
              key={idx}
              variants={staggerItemVariants}
              whileHover={cardHoverMotion}
              className={`flex flex-col justify-between rounded-[28px] bg-white p-7 sm:p-8 transition-shadow duration-300 ${item.highlighted
                  ? "border border-blue-200/80 shadow-xl shadow-blue-500/10 hover:shadow-2xl"
                  : "border border-slate-200/80 shadow-xs hover:shadow-lg"
                }`}
            >
              <div>
                {/* Category & Read Time */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF]">
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400 font-normal">
                    {item.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-[22px] font-extrabold text-slate-950 tracking-tight leading-snug mb-3">
                  {item.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal mb-8">
                  {item.excerpt}
                </p>
              </div>

              {/* Bottom Link */}
              <div>
                <Link
                  href="/insights"
                  className="group/link inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 hover:text-[#0066FF] transition-colors"
                >
                  <span>Read Perspective</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
