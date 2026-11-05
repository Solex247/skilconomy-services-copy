"use client";

import * as React from "react";
import { Eye, Network, Layers, ShieldCheck, Cpu } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";

const VISION_PILLARS = [
  {
    icon: Network,
    title: "Unified Discovery Infrastructure",
    description:
      "Aspiration to connect human competency profiles directly to global demand, eliminating frictional layers between capability verification and economic reward.",
  },
  {
    icon: Layers,
    title: "Integrated Work & Learning Cycles",
    description:
      "Bridging continuous education with immediate commercial delivery, where acquiring new skills directly unlocks live project workflows.",
  },
  {
    icon: Cpu,
    title: "Decentralized Commerce & Contracts",
    description:
      "Establishing sovereign agreements, milestone transparency, and verifiable digital equity for talent across emerging technology frontiers.",
  },
  {
    icon: ShieldCheck,
    title: "Sustained Human Productivity",
    description:
      "Focusing technology to augment human potential at massive scale, unlocking economic participation across high-potential international markets.",
  },
];

export default function SkilemanVisionSection() {
  return (
    <section className="relative w-full bg-white py-20 sm:py-28 border-b border-[#E0E0E0]">
      {/* Subtle radial background tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 80% 30%, rgba(26, 35, 126, 0.04) 0%, transparent 60%)",
        }}
      />

      <Container className="relative z-10 max-w-6xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EAF6] border border-[#C5CAE9] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E] mb-4">
            <Eye className="h-3 w-3" />
            LONG-TERM ASPIRATION
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D0D0D]">
            The vision
          </h2>

          <div className="mt-4 space-y-2">
            <p className="text-sm sm:text-base text-[#3D3D3D] leading-relaxed">
              We envision a unified infrastructure connecting professional discovery, work, learning,
              commerce, and human productivity into a single cohesive ecosystem.
            </p>
            <p className="text-xs font-mono text-[#303F9F] bg-[#E8EAF6] border border-[#C5CAE9] rounded-full-md px-3 py-1 inline-block">
              [PENDING: approved vision explanation]
            </p>
          </div>
        </motion.div>

        {/* 4 Architectural Vision Pillars */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {VISION_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                variants={staggerItemVariants}
                className="rounded-2xl bg-white border border-[#E0E0E0] p-6 flex flex-col justify-between hover:border-[#9FA8DA] hover:shadow-md transition-all shadow-sm"
              >
                <div>
                  <div className="h-10 w-10 rounded-full-lg bg-[#E8EAF6] border border-[#C5CAE9] flex items-center justify-center text-[#1A237E] mb-5">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-base font-bold text-[#0D0D0D] mb-2 leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-[#3D3D3D] leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[#E0E0E0] text-[10px] font-mono text-[#757575]">
                  Concept Architecture 0{idx + 1}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Framing reminder */}
        <p className="mt-10 text-center text-[11px] capitalize tracking-wider text-[#757575]">
          Visionary roadmap • Architecture described reflects long-term R&amp;D objectives
        </p>
      </Container>
    </section>
  );
}
