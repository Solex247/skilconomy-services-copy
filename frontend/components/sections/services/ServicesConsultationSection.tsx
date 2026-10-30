
"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

export default function ServicesConsultationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="consultation"
      className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#073B9A] via-[#0755D8] to-[#312E81] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Ambient gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-cyan-400/20 blur-[100px]" />
        <div className="absolute -right-24 top-0 h-[28rem] w-[28rem] rounded-full bg-violet-400/20 blur-[120px]" />
        <div className="absolute bottom-[-12rem] left-1/3 h-80 w-80 rounded-full bg-blue-300/20 blur-[100px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(3,17,54,0.24)_100%)]" />

        {/* Subtle decorative grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
          }}
        />
      </div>

      <Container className="relative z-10 max-w-7xl">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-50 shadow-sm backdrop-blur-xl sm:text-xs">
            <Sparkles
              aria-hidden="true"
              className="h-4 w-4 text-cyan-200"
            />
            Let's Talk
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-6xl">
            Not sure which service
            <br className="hidden sm:block" />{" "}
            <span className="bg-gradient-to-r from-white via-cyan-100 to-blue-200 bg-clip-text text-transparent">
              you need?
            </span>
          </h2>

          {/* Supporting copy */}
          <p className="mt-6 max-w-2xl text-sm leading-7 text-blue-50/85 sm:text-base sm:leading-8">
            Tell us about your goals and challenges. We can help you explore
            the services that best fit your business needs.
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <Link
              href="/services/consultation"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#0755D8] shadow-[0_8px_30px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-[0_12px_36px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0755D8] sm:w-auto"
            >
              Request a Consultation
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              Contact Us
            </Link>
          </div>

          {/* Supporting note */}
          <div className="mt-7 flex items-center gap-2 text-xs text-blue-50/75 sm:text-sm">
            <CheckCircle2
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-cyan-200"
            />
            Explore your options before deciding on a service.
          </div>

          {/* Decorative accent */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : { opacity: [0.35, 0.7, 0.35], scale: [0.98, 1.02, 0.98] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mt-12 h-px w-32 bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent sm:mt-14"
          />
        </motion.div>
      </Container>
    </section>
  );
}
