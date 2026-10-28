"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Compass, FlaskConical } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { SKILEMAN_CONFIG } from "@/lib/config/skileman-config";

export default function SkilemanClosingCtaSection() {
  return (
    <section className="relative w-full bg-[#F5F5F5] py-20 sm:py-28 overflow-hidden">
      {/* Background tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(26, 35, 126, 0.06) 0%, rgba(0, 105, 92, 0.04) 40%, transparent 70%)",
        }}
      />

      <Container className="relative z-10 max-w-4xl text-center">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-3xl bg-white border border-[#E0E0E0] p-8 sm:p-14 lg:p-16 shadow-sm relative overflow-hidden"
        >
          {/* Light decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#E8EAF6]/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#E0F2EE]/40 blur-3xl"
          />

          {/* Eyebrow Badge */}
          <span className="inline-block rounded-full bg-[#E8EAF6] border border-[#C5CAE9] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E] mb-5 relative z-10">
            COLLABORATION &amp; ADVISORY
          </span>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D0D0D] max-w-2xl mx-auto leading-tight relative z-10">
            Be part of what comes next
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-sm sm:text-base text-[#3D3D3D] max-w-xl mx-auto leading-relaxed relative z-10">
            Whether you represent an institution aligning with future talent infrastructure or an
            enterprise exploring advisory partnerships, we welcome your dialogue.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 relative z-10">
            <Link
              href={SKILEMAN_CONFIG.contactHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A237E] hover:bg-[#303F9F] text-white px-8 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider shadow-lg shadow-[#1A237E]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Compass className="h-4 w-4" />
              <span>Get in touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href={SKILEMAN_CONFIG.labsHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F5F5F5] border border-[#E0E0E0] hover:border-[#9FA8DA] text-[#0D0D0D] px-7 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98] shadow-sm"
            >
              <FlaskConical className="h-4 w-4 text-[#1A237E]" />
              <span>Explore Labs</span>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
