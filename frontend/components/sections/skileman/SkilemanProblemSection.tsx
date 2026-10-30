"use client";

import * as React from "react";
import { UserCheck, Building2, Unlink } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";
import { SKILEMAN_PROBLEM_AREAS } from "@/lib/config/skileman-config";

const ICONS = [UserCheck, Building2, Unlink];

export default function SkilemanProblemSection() {
  return (
    <section id="the-problem" className="relative w-full bg-white py-20 sm:py-28 border-b border-[#E0E0E0]">
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(26, 35, 126, 0.05) 0%, transparent 60%)",
        }}
      />

      <Container className="relative z-10 max-w-6xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <span className="inline-block rounded-full bg-[#E8EAF6] border border-[#9FA8DA] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E] mb-4">
            SYSTEMIC FRICTIONS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D0D0D]">
            The problem
          </h2>

          <div className="mt-4 space-y-2">
            <p className="text-sm sm:text-base text-[#3D3D3D] leading-relaxed">
              Global economic acceleration is hindered when skilled individuals cannot be
              transparently discovered, verified, or integrated into high-value enterprise work.
            </p>
            <p className="text-xs font-mono text-[#303F9F] bg-[#E8EAF6] border border-[#9FA8DA] rounded-full-md px-3 py-1 inline-block">
              [PENDING: approved problem statement]
            </p>
          </div>
        </motion.div>

        {/* 3 Icon-Supported Problem Points */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
        >
          {SKILEMAN_PROBLEM_AREAS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.id}
                variants={staggerItemVariants}
                className="relative rounded-2xl bg-white border border-[#E0E0E0] p-7 sm:p-8 flex flex-col justify-between hover:border-[#9FA8DA] hover:shadow-md transition-all shadow-sm"
              >
                <div>
                  <div className="h-12 w-12 rounded-xl bg-[#E8EAF6] border border-[#C5CAE9] flex items-center justify-center text-[#1A237E] mb-6">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="text-[10px] font-extrabold capitalize tracking-wider text-[#757575] block mb-2">
                    {item.themeCategory}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold text-[#0D0D0D] mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#3D3D3D] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E0E0E0] flex items-center justify-between text-[11px] text-[#757575]">
                  <span>Proposed Theme 0{idx + 1}</span>
                  <span className="font-mono text-[#5C6BC0]">Aspirational Focus</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
