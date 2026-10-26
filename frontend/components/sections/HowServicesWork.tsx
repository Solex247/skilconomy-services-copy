"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  Pencil,
  Users,
  Rocket,
  ChevronRight,
  MessageSquare,
  Check,
  Send,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { SkilconomyLogo } from "@/components/layout/SkilconomyLogo";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";

export default function HowServicesWork() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-24 border-b border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION 1: HOW OUR SERVICES WORK
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 lg:gap-16 mb-14 sm:mb-18"
        >
          {/* Left Column: Heading & Description */}
          <div className="max-w-xl">
            {/* Eyebrow badge with dash */}
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0066FF] mb-4">
              <span className="font-semibold text-blue-500">—</span>
              <span>HOW OUR SERVICES WORK</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
              Simple Process.
              <br />
              Real Solutions.
            </h2>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-slate-500 font-normal max-w-lg">
              Getting started with Skilconomy services is easy. We make the
              process simple, transparent and focused on delivering the right
              solution for your needs.
            </p>
          </div>

          {/* Right Column: Visual Journey Illustration */}
          <div className="relative flex items-center justify-center lg:justify-end shrink-0 w-full lg:w-auto">
            {/* Ambient subtle glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(0, 102, 255, 0.12) 0%, rgba(0, 229, 255, 0.08) 50%, transparent 70%)",
              }}
            />

            <div className="relative flex items-center gap-6 sm:gap-8 py-4">
              {/* SVG Connecting Flow Lines */}
              <svg
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-24 pointer-events-none -z-0"
                viewBox="0 0 340 100"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M 45 50 C 95 15, 120 20, 170 50 C 220 80, 245 40, 295 50"
                  stroke="#0066FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="opacity-75"
                />
                {/* Node dots along curve */}
                <circle cx="105" cy="30" r="3.5" fill="#0066FF" />
                <circle cx="235" cy="65" r="3.5" fill="#00C48C" />
                <circle cx="255" cy="52" r="3" fill="#0066FF" />
              </svg>

              {/* Node 1: Your Need */}
              <div className="relative z-10 flex flex-col items-center justify-center h-20 w-20 sm:h-22 sm:w-22 rounded-2xl bg-white border border-slate-100 shadow-lg shadow-slate-200/50 p-2.5 text-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066FF] text-white shadow-sm mb-1.5">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-bold text-slate-800">
                  Your Need
                </span>
              </div>

              {/* Node 2: Skilconomy Core Hub (Centerpiece) */}
              <div className="relative z-10 flex flex-col items-center justify-center h-24 w-24 sm:h-26 sm:w-26 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-blue-500/10 p-3">
                {/* Top-Right Green Checkmark Badge */}
                <div className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] text-white shadow-sm">
                  <Check className="h-3 w-3 stroke-[3]" />
                </div>
                <SkilconomyLogo size={42} className="h-11 w-11" />
              </div>

              {/* Node 3: Our Solution */}
              <div className="relative z-10 flex flex-col items-center justify-center h-20 w-20 sm:h-22 sm:w-22 rounded-2xl bg-white border border-slate-100 shadow-lg shadow-slate-200/50 p-2.5 text-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00C48C] text-white shadow-sm mb-1.5">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <span className="text-[10px] font-bold text-slate-800">
                  Our Solution
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            FOUR PROCESS CARDS (WITH ARROW CONNECTORS)
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative"
        >
          {/* ──────────────────────────────────────────────────────────
              STEP 01: EXPLORE
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="relative flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-xs transition-shadow duration-300 hover:shadow-lg min-h-[250px]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF7FF] text-[#0099FF] mb-6">
                <Search className="h-5 w-5 stroke-[2.2]" />
              </div>

              <span className="text-xs font-bold text-[#0066FF] block mb-1.5">
                01
              </span>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
                Explore
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                Browse our service catalogue and find the solution that fits your
                needs.
              </p>
            </div>

            {/* Connecting right arrow (hidden on mobile, visible on desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 h-7 w-7 items-center justify-center rounded-full bg-white border border-slate-200 shadow-xs text-slate-400"
            >
              <ChevronRight className="h-4 w-4" />
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              STEP 02: TELL US WHAT YOU NEED (HIGHLIGHTED CARD)
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="relative flex flex-col justify-between rounded-[24px] border border-[#0066FF]/35 bg-white p-7 shadow-xl shadow-blue-500/10 transition-shadow duration-300 hover:shadow-2xl min-h-[250px]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDFDF5] text-[#10B981] mb-6">
                <Pencil className="h-5 w-5 stroke-[2.2]" />
              </div>

              <span className="text-xs font-bold text-[#0066FF] block mb-1.5">
                02
              </span>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
                Tell Us What You Need
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                Submit a service request or book a consultation. Share a few
                details about your project or goal.
              </p>
            </div>

            {/* Connecting right arrow */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 h-7 w-7 items-center justify-center rounded-full bg-white border border-slate-200 shadow-xs text-slate-400"
            >
              <ChevronRight className="h-4 w-4" />
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              STEP 03: WE REVIEW
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="relative flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-xs transition-shadow duration-300 hover:shadow-lg min-h-[250px]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F0FF] text-[#8B5CF6] mb-6">
                <Users className="h-5 w-5 stroke-[2.2]" />
              </div>

              <span className="text-xs font-bold text-[#0066FF] block mb-1.5">
                03
              </span>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
                We Review
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                Our team reviews your request, gets in touch, and recommends the
                best solution.
              </p>
            </div>

            {/* Connecting right arrow */}
            <div
              aria-hidden="true"
              className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 h-7 w-7 items-center justify-center rounded-full bg-white border border-slate-200 shadow-xs text-slate-400"
            >
              <ChevronRight className="h-4 w-4" />
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────────
              STEP 04: GET STARTED
             ────────────────────────────────────────────────────────── */}
          <motion.div
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="relative flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-7 shadow-xs transition-shadow duration-300 hover:shadow-lg min-h-[250px]"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF5FF] text-[#0066FF] mb-6">
                <Rocket className="h-5 w-5 stroke-[2.2]" />
              </div>

              <span className="text-xs font-bold text-[#0066FF] block mb-1.5">
                04
              </span>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
                Get Started
              </h3>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                We confirm the scope, agree on next steps, and move your project
                forward.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ============================================================
            SECTION 2: "NEED SOMETHING SPECIFIC?" CTA BANNER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-14 sm:mt-18 rounded-[28px] sm:rounded-[32px] bg-[#EDF5FF] border border-blue-100/80 p-8 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Left Content */}
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full bg-white/90 border border-blue-200/60 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-3 shadow-xs">
                NEED SOMETHING SPECIFIC?
              </span>

              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-slate-950 leading-tight">
                Let’s discuss your project.
              </h3>

              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 font-normal">
                Tell us what you need and our team will help you find the right
                service, timeline and next steps.
              </p>
            </div>

            {/* Right Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              {/* Primary Blue Button */}
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-6 py-3.5 text-sm font-semibold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span>Request a Service</span>
                <ArrowRight className="h-4 w-4 ml-0.5 transition-transform group-hover:translate-x-1" />
              </Link>

              {/* Outlined White/Blue Button */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-blue-300/80 bg-white/80 hover:bg-white text-[#0066FF] px-6 py-3.5 text-sm font-semibold shadow-xs transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4 text-[#0066FF]" />
                <span>Request a Consultation</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
