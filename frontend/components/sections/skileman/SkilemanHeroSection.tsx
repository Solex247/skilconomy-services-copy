"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Sparkles, Compass } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import HeroWaveBackground from "@/components/layout/HeroWaveBackground";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { SKILEMAN_CONFIG } from "@/lib/config/skileman-config";

/**
 * GLOBE BLENDING - the three knobs
 *
 * GLOBE_BLEND decides how the picture mixes with the wave behind it:
 *  - "screen"   : best when the PNG has a dark or black background, or glows. Dark pixels
 *                 vanish into the blue and bright pixels glow. On the white fade at the
 *                 bottom it dissolves by itself. (default)
 *  - "multiply" : use this only if the PNG sits on a WHITE background.
 *  - "normal"   : no blending. Use it if "screen" washes out the globe's colours. The
 *                 feathered mask below still removes any hard edge.
 */
const GLOBE_BLEND: "screen" | "multiply" | "normal" = "screen";

/** Fades every edge of the picture, so no rectangle or hard rim is ever visible. */
const GLOBE_MASK =
  "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, rgba(0,0,0,0.7) 84%, transparent 100%)";

/** Light colour grading so the globe sits in the same blue as the wave. */
const GLOBE_FILTER = "saturate(1.1) contrast(1.05)";

export default function SkilemanHeroSection() {
  const isLive = SKILEMAN_CONFIG.status === "live";
  const shouldReduceMotion = useReducedMotion();

  const handleScrollToStory = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("the-problem");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    // pb-0: the globe layer below sits on the section's bottom edge.
    <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-0 text-center">
      {/* 1. Dynamic 3D Contour Wave Pattern Background — Standardized across Skilconomy */}
      <HeroWaveBackground />

      {/* 2. Seamless glowing white transition into the light body section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-b from-transparent via-white/60 to-white z-0"
      />

      {/* 3. GLOBE LAYER
          This must be a direct child of the section (not inside the Container) so it
          shares one stacking context with the wave. That is what lets mix-blend-mode
          blend the globe with the wave. Do not add "isolate", "z-10", opacity or a
          transform to THIS div, because each one would cut the blend off. Animations
          live on the inner motion.div instead. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] mx-auto w-[min(100%,760px)]"
        style={{ mixBlendMode: GLOBE_BLEND }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="relative w-full"
        >
          {/* Atmospheric glow behind the globe */}
          <div className="absolute left-1/2 top-[48%] aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-[90px]" />
          <div className="absolute left-1/2 top-[55%] aspect-square w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/25 blur-[100px]" />

          {/* Floating Earth */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [-6, 6, -6] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto aspect-[1/0.82] w-full"
          >
            <Image
              src="/skileman-earth-globe.png"
              alt="A luminous digital Earth symbolizing Skileman's vision of connecting skilled professionals worldwide"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 85vw, 760px"
              className="object-contain"
              style={{
                filter: GLOBE_FILTER,
                maskImage: GLOBE_MASK,
                WebkitMaskImage: GLOBE_MASK,
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      <Container className="relative z-10 max-w-7xl">
        <div className="flex flex-col items-center">
          {/* Eyebrow: Flagship label + Configurable Status Badge */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-6"
          >
            {/* Small Flagship Label */}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3.5 py-1 text-[11px] font-extrabold capitalize tracking-widest text-white backdrop-blur-md shadow-xs">
              <Sparkles className="h-3 w-3 text-cyan-300" />
              FLAGSHIP
            </span>

            {/* Configurable Status Badge */}
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-300/40 px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-emerald-100 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-300 animate-ping" />
                LIVE PLATFORM
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-900/30 border border-cyan-300/40 px-3.5 py-1 text-[11px] font-semibold capitalize tracking-wider text-cyan-200 backdrop-blur-md"
                title="Development Preview — Production Status Pending Approval"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
                {SKILEMAN_CONFIG.statusBadgeLabel}
              </span>
            )}

            <span className="rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 text-[10px] font-medium tracking-wide text-white/90">
              Skilconomy Strategic Initiative
            </span>
          </motion.div>

          {/* Main Large Vision Statement (Aspirational Framing) */}
          <motion.h1
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.08 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[66px] font-extrabold tracking-tight text-white leading-[1.08] max-w-5xl mx-auto text-balance"
          >
            Empowering 3 Billion Skilled Professionals.{" "}

          </motion.h1>

          {/* Supporting Copy & Pending Marker */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-2xl mx-auto space-y-2"
          >
            <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
              A foundational global initiative connecting verified talent, practical industry
              readiness, and decentralized digital enterprise.
            </p>
            <p className="text-xs font-mono text-cyan-100 bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 inline-block backdrop-blur-xs">
              {SKILEMAN_CONFIG.supportingCopy}
            </p>
          </motion.div>

          {/* Governance Notice */}
          <motion.p
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mt-3 text-[11px] capitalize tracking-wider text-white/70 max-w-xl"
          >
            Strategic long-term vision • Features depicted reflect proposed architecture
          </motion.p>

          {/* Primary & Secondary Action Buttons */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 relative z-20"
          >
            {isLive && SKILEMAN_CONFIG.liveUrl ? (
              <a
                href={SKILEMAN_CONFIG.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 text-[#0755D8] px-8 py-3.5 text-xs sm:text-sm font-extrabold capitalize tracking-wider shadow-lg shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Open Skileman</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#the-problem"
                onClick={handleScrollToStory}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 text-[#0755D8] px-8 py-3.5 text-xs sm:text-sm font-extrabold capitalize tracking-wider shadow-lg shadow-black/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore the story</span>
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </a>
            )}

            <Link
              href={SKILEMAN_CONFIG.contactHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white px-7 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Compass className="h-4 w-4 text-cyan-200" />
              <span>Get in touch</span>
            </Link>
          </motion.div>

          {/* Spacer: reserves the globe's height in the layout. The globe itself is drawn
              by the absolute layer above, so it can blend with the wave. */}
          <div
            aria-hidden="true"
            className="mx-auto mt-10 aspect-[1/0.82] w-full max-w-[760px] sm:mt-12"
          />
        </div>
      </Container>
    </section>
  );
}