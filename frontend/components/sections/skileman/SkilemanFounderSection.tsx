"use client";

import * as React from "react";
import { Quote, User, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { SKILEMAN_CONFIG } from "@/lib/config/skileman-config";

export default function SkilemanFounderSection() {
  return (
    <section className="relative w-full bg-[#F5F5F5] py-20 sm:py-28 border-b border-[#E0E0E0]">
      <Container className="relative z-10 max-w-5xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-3xl bg-white border border-[#E0E0E0] p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-sm"
        >
          {/* Subtle ambient gradient overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#E8EAF6]/60 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Founder Story Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EAF6] border border-[#C5CAE9] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E]">
                <Sparkles className="h-3 w-3" />
                FOUNDER-LED NARRATIVE
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0D0D0D]">
                Why we are building it
              </h2>

              {/* Two short paragraphs marked pending */}
              <div className="space-y-4 text-[#3D3D3D] text-sm sm:text-base leading-relaxed">
                <p className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-xl p-4 font-mono text-xs text-[#757575]">
                  <span className="block font-bold text-[#1A237E] mb-1 font-sans text-xs">
                    Narrative Foundation — Paragraph 1
                  </span>
                  [PENDING: approved founder story]
                </p>

                <p className="bg-[#F5F5F5] border border-[#E0E0E0] rounded-xl p-4 font-mono text-xs text-[#757575]">
                  <span className="block font-bold text-[#1A237E] mb-1 font-sans text-xs">
                    Narrative Foundation — Paragraph 2
                  </span>
                  [PENDING: approved founder story]
                </p>
              </div>

              {/* One-line quotation */}
              <div className="pt-2">
                <div className="relative rounded-2xl bg-[#E8EAF6] border border-[#C5CAE9] p-5 pl-6">
                  <Quote className="h-6 w-6 text-[#1A237E] mb-2 opacity-80" />
                  <blockquote className="text-sm sm:text-base font-semibold text-[#0D0D0D] italic">
                    &ldquo;[PENDING: approved founder quote]&rdquo;
                  </blockquote>
                  <p className="text-[11px] capitalize tracking-wider text-[#757575] mt-2">
                    Executive Leadership • Skilconomy Ltd
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Neutral Portrait Area */}
            {SKILEMAN_CONFIG.showFounderPortrait && (
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div className="w-full max-w-[320px] aspect-[4/5] rounded-2xl bg-gradient-to-b from-[#E8EAF6] via-[#F5F5F5] to-white border border-[#E0E0E0] p-6 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden group">
                  {/* Fine grid overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(26,35,126,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,35,126,0.08) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />

                  {/* Neutral Avatar / Silhouette Icon */}
                  <div className="h-24 w-24 rounded-full bg-[#E8EAF6] border border-[#C5CAE9] flex items-center justify-center text-[#9FA8DA] shadow-inner mb-5 relative z-10">
                    <User className="h-12 w-12 text-[#9FA8DA]" />
                  </div>

                  <div className="relative z-10 space-y-1.5">
                    <span className="inline-block rounded-full bg-[#E8EAF6] px-3 py-1 text-[10px] font-mono capitalize tracking-wider text-[#1A237E] border border-[#C5CAE9]">
                      Placeholder
                    </span>
                    <p className="text-xs font-mono text-[#757575]">
                      [PENDING: approved founder portrait]
                    </p>
                    <p className="text-[10px] text-[#757575] max-w-[200px]">
                      Neutral development asset. Replaced upon executive asset sign-off.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
