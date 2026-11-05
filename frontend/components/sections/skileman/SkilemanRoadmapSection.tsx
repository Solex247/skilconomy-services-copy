"use client";

import * as React from "react";
import { Milestone } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";
import { SKILEMAN_CONFIG, SKILEMAN_ROADMAP } from "@/lib/config/skileman-config";

export default function SkilemanRoadmapSection() {
  if (!SKILEMAN_CONFIG.showRoadmap) {
    return null;
  }

  return (
    <section className="relative w-full bg-white py-20 sm:py-28 border-b border-[#E0E0E0]">
      <Container className="relative z-10 max-w-5xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EAF6] border border-[#C5CAE9] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E] mb-4">
            <Milestone className="h-3 w-3" />
            DEVELOPMENT HORIZON
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D0D0D]">
            Architecture milestones
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#3D3D3D] leading-relaxed">
            Indicative conceptual progression for research, design sandbox, and ecosystem rollout.
          </p>

          <p className="mt-3 text-[11px] font-mono text-[#F57C00] bg-[#FFF8F0] border border-[#FFE0B2] rounded-full px-4 py-1 inline-block">
            Note: Content reflects preliminary milestones. No delivery dates or operational commitments are implied.
          </p>
        </motion.div>

        {/* 4-Milestone Timeline Cards */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SKILEMAN_ROADMAP.map((m) => (
            <motion.div
              key={m.number}
              variants={staggerItemVariants}
              className="relative rounded-2xl bg-white border border-[#E0E0E0] p-6 flex flex-col justify-between hover:border-[#9FA8DA] hover:shadow-md transition-all shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="h-8 w-8 rounded-full-lg bg-[#E8EAF6] border border-[#C5CAE9] text-[#1A237E] font-mono font-bold text-xs flex items-center justify-center">
                    0{m.number}
                  </span>
                  <span className="text-[10px] font-mono capitalize tracking-wider text-[#F57C00] bg-[#FFF8F0] border border-[#FFE0B2] px-2 py-0.5 rounded-full">
                    {m.statusText}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0D0D0D] mb-2">
                  {m.label}
                </h3>

                <p className="text-xs text-[#3D3D3D] leading-relaxed font-normal">
                  {m.detail}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#E0E0E0] text-[10px] font-mono text-[#757575]">
                Phase {m.number} Review
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
