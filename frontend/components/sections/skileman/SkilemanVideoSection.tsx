"use client";

import * as React from "react";
import { Play, Video } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { SKILEMAN_CONFIG } from "@/lib/config/skileman-config";

export default function SkilemanVideoSection() {
  if (!SKILEMAN_CONFIG.showVideoSection) {
    return null;
  }

  return (
    <section className="relative w-full bg-[#F5F5F5] py-20 sm:py-28 border-b border-[#E0E0E0]">
      <Container className="relative z-10 max-w-4xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EAF6] border border-[#C5CAE9] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E] mb-4">
            <Video className="h-3 w-3" />
            FOUNDER VISION BRIEFING
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0D0D0D] mb-8">
            The Skileman Thesis in Motion
          </h2>

          {/* Video Poster Area with Labelled Development Placeholder */}
          <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-linear-to-tr from-[#E8EAF6] via-white to-[#E0F2EE] border border-[#E0E0E0] shadow-sm flex flex-col items-center justify-center p-6 sm:p-12 text-center group">
            {/* Fine decorative grid pattern */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(26, 35, 126, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(26, 35, 126, 0.08) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            {/* Non-functional play button with clear label */}
            <div className="relative z-10 flex flex-col items-center">
              <div
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-[#E8EAF6] border-2 border-[#9FA8DA] flex items-center justify-center text-[#1A237E] shadow-md cursor-not-allowed opacity-90 transition-transform"
                title="Development Placeholder — No video source configured"
                aria-label="Video preview placeholder (Non-functional)"
              >
                <Play className="h-8 w-8 sm:h-10 sm:w-10 text-[#1A237E] ml-1 fill-[#1A237E]/20" />
              </div>

              <span className="mt-4 text-xs font-mono capitalize tracking-widest text-[#1A237E] bg-white border border-[#C5CAE9] rounded-full px-4 py-1.5 shadow-sm">
                Development Preview — Approved Media Pending
              </span>
            </div>

            {/* Corner badge indicating media status */}
            <div className="absolute top-4 left-4 z-10">
              <span className="text-[10px] font-mono text-[#757575] bg-white/90 px-2.5 py-1 rounded-full-md border border-[#E0E0E0]">
                Media Slot: Video Poster Placeholder
              </span>
            </div>
          </div>

          {/* Caption with [PENDING: approved video caption] */}
          <div className="mt-6 max-w-xl mx-auto space-y-2">
            <p className="text-xs font-mono text-[#303F9F] bg-[#E8EAF6] border border-[#C5CAE9] rounded-full-lg p-2.5 inline-block">
              [PENDING: approved video caption]
            </p>
            <p className="text-[11px] text-[#757575]">
              This media section is configurable and can be suppressed from production until approved assets are provided.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
