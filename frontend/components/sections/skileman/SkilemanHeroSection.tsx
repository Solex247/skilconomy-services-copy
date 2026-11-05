
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles, Compass } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import HeroWaveBackground from "@/components/layout/HeroWaveBackground";
import { fadeUpVariants } from "@/lib/motion";
import { SKILEMAN_CONFIG } from "@/lib/config/skileman-config";

export default function SkilemanHeroSection() {
  const isLive = SKILEMAN_CONFIG.status === "live";
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToStory = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    document.getElementById("the-problem")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden pt-28 pb-12 text-center sm:pt-36 md:pt-40">

      {/* 1. Wave background — deepest layer */}
      <div className="absolute inset-0 z-0">
        <HeroWaveBackground />
      </div>

      {/* 2. Globe — blended into the wave background via mask + colour-matched filter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {/* Slow float animation */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src="/skileman-earth-globe.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="scale-[1.08] object-cover object-center sm:scale-[1.04]"
              style={{
                opacity: 0.52,
                /*
                 * Pull the globe's colours toward the wave's navy-cyan palette:
                 *  - brightness(0.78)   → darkens so it sits in the deep blue background
                 *  - hue-rotate(-8deg)  → nudges greens slightly toward cyan
                 *  - saturate(0.85)     → reduces vividness so it doesn't compete with wave crest
                 *  - contrast(1.08)     → keeps continent/ocean definition crisp
                 */
                filter:
                  "brightness(0.78) hue-rotate(-8deg) saturate(0.85) contrast(1.08)",
                /*
                 * Radial CSS mask: the globe is fully visible at the centre
                 * (50% 44%) and dissolves to transparent at all edges,
                 * so there is no hard cutoff against the wave gradient.
                 */
                WebkitMaskImage:
                  "radial-gradient(ellipse 80% 76% at 50% 44%, black 22%, rgba(0,0,0,0.6) 52%, transparent 76%)",
                maskImage:
                  "radial-gradient(ellipse 80% 76% at 50% 44%, black 22%, rgba(0,0,0,0.6) 52%, transparent 76%)",
              }}
            />
          </motion.div>

          {/* Colour-matched inner haze — ties the globe's atmosphere to the wave tones */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 58% 52% at 50% 44%, rgba(7,157,189,0.16) 0%, rgba(7,85,216,0.10) 52%, transparent 78%)",
            }}
          />
        </motion.div>
      </div>

      {/* 3. Bottom fade — transitions through the wave's own deep navy into white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[2]"
        style={{
          height: "32%",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(6,72,200,0.22) 30%, rgba(0,22,168,0.52) 60%, white 100%)",
        }}
      />

      {/* 4. All content above the globe */}
      <Container className="relative z-10 max-w-7xl">
        <div className="flex flex-col items-center">

          {/* Eyebrow labels */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mb-6 flex flex-wrap items-center justify-center gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3.5 py-1 text-[11px] font-extrabold tracking-widest text-white backdrop-blur-md shadow-xs">
              <Sparkles className="h-3 w-3 text-cyan-300" />
              FLAGSHIP
            </span>

            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 bg-emerald-500/20 px-3.5 py-1 text-[11px] font-bold tracking-wider text-emerald-100 backdrop-blur-md">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-300" />
                LIVE PLATFORM
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/40 bg-cyan-900/30 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-cyan-200 backdrop-blur-md"
                title="Development Preview — Production Status Pending Approval"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
                {SKILEMAN_CONFIG.statusBadgeLabel}
              </span>
            )}

            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
              Skilconomy Strategic Initiative
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.08 }}
            className="mx-auto max-w-5xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[66px]"
          >
            Empowering 3 Billion Skilled Professionals.
          </motion.h1>

          {/* Supporting copy */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl space-y-2"
          >
            <p className="text-base font-normal leading-relaxed text-white/90 sm:text-lg">
              A foundational global initiative connecting verified talent,
              practical industry readiness, and decentralized digital enterprise.
            </p>

            <p className="inline-block rounded-full-lg border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs text-cyan-100 backdrop-blur-md">
              {SKILEMAN_CONFIG.supportingCopy}
            </p>
          </motion.div>

          {/* Governance notice */}
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mt-3 max-w-xl text-[11px] tracking-wider text-white/70"
          >
            Strategic long-term vision • Features depicted reflect proposed architecture
          </motion.p>

          {/* Action buttons */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.24 }}
            className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {isLive && SKILEMAN_CONFIG.liveUrl ? (
              <a
                href={SKILEMAN_CONFIG.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-extrabold tracking-wider text-[#0755D8] shadow-lg shadow-black/10 transition-all hover:scale-[1.02] hover:bg-slate-100 active:scale-[0.98] sm:text-sm"
              >
                <span>Open Skileman</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#the-problem"
                onClick={handleScrollToStory}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-extrabold tracking-wider text-[#0755D8] shadow-lg shadow-black/10 transition-all hover:scale-[1.02] hover:bg-slate-100 active:scale-[0.98] sm:text-sm"
              >
                <span>Explore the story</span>
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </a>
            )}

            <Link
              href={SKILEMAN_CONFIG.contactHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/15 px-7 py-3.5 text-xs font-bold tracking-wider text-white backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-white/25 active:scale-[0.98] sm:text-sm"
            >
              <Compass className="h-4 w-4 text-cyan-200" />
              <span>Get in touch</span>
            </Link>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
