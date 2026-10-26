"use client";

import { Quote } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

export default function AboutFounderSection() {
  return (
    <section className="relative w-full bg-[#f8faff] py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-4xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="inline-block rounded-full bg-blue-50 border border-blue-200/60 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
            LEADERSHIP PERSPECTIVE
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
            A message from our founder
          </h2>
        </motion.div>

        {/* Founder Card */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-[32px] border border-blue-100 bg-white p-7 sm:p-10 shadow-lg shadow-blue-900/5 text-left"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
            {/* Left: Avatar */}
            <div className="flex flex-col items-center text-center shrink-0">
              <div className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full overflow-hidden border-4 border-blue-50 shadow-md">
                {/* Fallback stylish avatar or image */}
                <div className="h-full w-full bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 flex items-center justify-center text-white text-2xl font-black">
                  SL
                </div>
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-3">
                Founder &amp; Chief Executive
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Skilconomy Ltd
              </p>
            </div>

            {/* Right: Quote */}
            <div className="flex-1 space-y-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0066FF]">
                <Quote className="h-5 w-5" />
              </span>

              <p className="text-sm sm:text-base leading-relaxed text-slate-700 font-medium italic">
                &ldquo;We started Skilconomy with a simple conviction: technology shouldn&apos;t just be consumed—it should be built, understood, and leveraged to create lasting economic value. Everything we do is anchored in practical execution, verified capabilities, and real-world mastery.&rdquo;
              </p>

              <div className="pt-2 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                London &amp; Lagos • Global Operations
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
