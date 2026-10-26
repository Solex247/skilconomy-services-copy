"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Clock,
  Sparkles,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import type { ProgrammeDetail } from "@/types/training";
import { getCohortStateConfig } from "@/lib/api/training";

interface ProgrammesListContentProps {
  programmes: ProgrammeDetail[];
}

/* ── Abstract SVG Banner Illustrations for the 4 Tracks ───────────────── */
function TrackIllustration({ visual }: { visual: string }) {
  if (visual === "strategic-growth") {
    // Funnel & node path network
    return (
      <svg className="w-full h-full opacity-60" viewBox="0 0 240 80" fill="none">
        <path
          d="M20 20C60 20 80 50 120 50C160 50 180 30 220 30"
          stroke="#38bdf8"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path
          d="M20 60C70 60 90 30 140 30C190 30 200 45 220 45"
          stroke="#818cf8"
          strokeWidth="1.5"
        />
        <circle cx="120" cy="50" r="4" fill="#38bdf8" />
        <circle cx="140" cy="30" r="4" fill="#818cf8" />
        <circle cx="60" cy="35" r="3" fill="#60a5fa" />
        <rect x="170" y="22" width="16" height="16" rx="3" stroke="#93c5fd" strokeWidth="1" />
      </svg>
    );
  }
  if (visual === "brand-strategy") {
    // Shapes: cylinder, circle, frame
    return (
      <svg className="w-full h-full opacity-60" viewBox="0 0 240 80" fill="none">
        <rect x="70" y="20" width="30" height="40" rx="4" stroke="#c084fc" strokeWidth="1.5" />
        <circle cx="130" cy="40" r="18" stroke="#a855f7" strokeWidth="1.5" />
        <ellipse cx="180" cy="40" rx="14" ry="20" stroke="#e879f9" strokeWidth="1.5" />
        <path d="M40 40H60M150 40H165" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="2 2" />
      </svg>
    );
  }
  if (visual === "engineering") {
    // Browser window & code brackets
    return (
      <svg className="w-full h-full opacity-60" viewBox="0 0 240 80" fill="none">
        <rect x="50" y="15" width="140" height="50" rx="6" stroke="#38bdf8" strokeWidth="1.5" />
        <line x1="50" y1="28" x2="190" y2="28" stroke="#38bdf8" strokeWidth="1" />
        <circle cx="62" cy="22" r="2" fill="#ef4444" />
        <circle cx="70" cy="22" r="2" fill="#eab308" />
        <circle cx="78" cy="22" r="2" fill="#22c55e" />
        <path d="M100 45L90 52L100 59M140 45L150 52L140 59M115 62L125 42" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  // Product systems / UI/UX
  return (
    <svg className="w-full h-full opacity-60" viewBox="0 0 240 80" fill="none">
      <rect x="60" y="20" width="40" height="40" rx="20" stroke="#34d399" strokeWidth="1.5" />
      <rect x="90" y="25" width="70" height="30" rx="8" stroke="#2dd4bf" strokeWidth="1.5" fill="#0f172a" fillOpacity="0.5" />
      <circle cx="145" cy="40" r="6" fill="#10b981" />
      <path d="M40 40H60M160 40H180" stroke="#6ee7b7" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  );
}

/* ── FAQ Item Component ───────────────────────────────────────────────── */
function FaqAccordion({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border border-slate-200/90 rounded-2xl bg-white overflow-hidden transition-all">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-slate-900 hover:text-[#0066FF] transition-colors"
      >
        <span>{question}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProgrammesListContent({ programmes }: ProgrammesListContentProps) {
  return (
    <div className="flex-1 flex flex-col bg-[#fafafa]">
      {/* ── Page Header Section ── */}
      <section className="bg-white border-b border-slate-200/80 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <Container className="max-w-7xl">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/70 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Cohort 2027 Intake Available</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
              Programmes
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-500 leading-relaxed">
              [PENDING: approved intro lead string summary]
            </p>
          </div>

          {/* ── Top Admissions Banner Card ── */}
          <div className="rounded-[28px] border border-blue-100 bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-block rounded-full bg-blue-100/90 text-[#0066FF] font-bold text-[10px] uppercase tracking-wider px-3 py-0.5">
                  January 2027 Intake
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Applications Open
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 leading-snug">
                Admissions Open for Winter 2027 Cohort
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Application submission is live for selected specializations. Reserve your candidacy
                early — applications close upon cohort capacity reaching institutional limits.
              </p>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                <ShieldCheck className="h-4 w-4 text-[#0066FF]" />
                <span>
                  Verified candidate admissions review process with zero commitment fee prior to verification.
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                href="/services/consultation"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-2.5 text-xs sm:text-sm transition-all"
              >
                Schedule Consultation
              </Link>
              <Link
                href="/training/apply"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold px-6 py-2.5 text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Apply now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Available Cohorts Grid ── */}
      <section className="py-12 sm:py-16">
        <Container className="max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Available Cohorts
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Curated enterprise-oriented curricula designed for structured skills development.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-1.5 self-start sm:self-auto shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0066FF]" />
              <span>Cohort 2027.1 Enrollment Schedule</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {programmes.map((p) => {
              const stateCfg = getCohortStateConfig(p.cohortState);
              const isWaitlist = stateCfg.isWaitlist;

              return (
                <article
                  key={p.id}
                  className="rounded-[28px] border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Dark Banner Header with Track & Abstract Diagram */}
                    <div className="h-28 w-full bg-gradient-to-r from-slate-950 via-slate-900 to-[#0B1536] relative p-5 flex items-center justify-between overflow-hidden">
                      <div className="absolute inset-0 pointer-events-none">
                        <TrackIllustration visual={p.bannerVisual} />
                      </div>
                      <div className="relative z-10">
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400">
                          {p.track}
                        </span>
                        <p className="text-[11px] font-bold text-slate-400">{p.trackNumber}</p>
                      </div>
                      <div className="relative z-10">
                        <span className="rounded-full bg-white/10 backdrop-blur-xs border border-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                          {p.cohortId}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 sm:p-7">
                      {/* Status Badges Row */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${stateCfg.badgeClass}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${stateCfg.dotClass}`} />
                          <span>{stateCfg.label}</span>
                        </span>
                        {p.seatsStatusText && (
                          <span
                            className={`text-[11px] font-bold ${
                              p.cohortState === "applications_closing"
                                ? "text-amber-600"
                                : "text-[#0066FF]"
                            }`}
                          >
                            {p.seatsStatusText}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight mb-2">
                        {p.shortTitle}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed mb-6 line-clamp-3">
                        {p.description}
                      </p>

                      {/* Metadata Table */}
                      <div className="space-y-2 py-4 border-t border-b border-slate-100 text-xs">
                        <div className="flex items-center justify-between text-slate-500">
                          <span className="flex items-center gap-1.5 text-slate-400">
                            <Clock className="h-3.5 w-3.5" /> Duration:
                          </span>
                          <span className="font-semibold text-slate-700">{p.duration}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-500">
                          <span className="text-slate-400">Format:</span>
                          <span className="font-semibold text-slate-700">{p.format}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-500">
                          <span className="text-slate-400">Tuition:</span>
                          <span className="font-semibold text-slate-700">{p.tuition}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-6 sm:p-7 pt-0 grid grid-cols-2 gap-3">
                    <Link
                      href={`/training/programmes/${p.slug}`}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 py-3 text-xs font-bold transition-colors"
                    >
                      View Programme
                    </Link>
                    {isWaitlist ? (
                      <Link
                        href={`/training/programmes/${p.slug}/waitlist`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white py-3 text-xs font-bold transition-colors shadow-sm"
                      >
                        <Lock className="h-3 w-3" />
                        <span>Join the Waitlist ↗</span>
                      </Link>
                    ) : (
                      <Link
                        href={`/training/apply?programme=${p.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white py-3 text-xs font-bold transition-colors shadow-md shadow-blue-500/20"
                      >
                        <span>Apply for This Programme</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── How to Apply (3 Steps) ── */}
      <section className="py-12 bg-white border-t border-b border-slate-200/80">
        <Container className="max-w-7xl">
          <div className="max-w-2xl mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
              ADMISSION PROCESS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">How to apply</h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Our three-step admission workflow for prospective candidates:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0066FF] text-white text-xs font-bold">
                    01
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    INTAKE STAGE
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">1. Apply</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  Submit your candidate application form during the active enrollment window with your
                  background details and motivation statement.
                </p>
              </div>
              <p className="text-[11px] text-slate-400 font-medium pt-3 border-t border-slate-200/60">
                No public sign-up required • Direct application review
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0066FF] text-white text-xs font-bold">
                    02
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    REVIEW STAGE
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">2. Admission decision</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  Admissions committee evaluates application materials against prerequisite
                  expectations. Decisions are communicated directly via email.
                </p>
              </div>
              <p className="text-[11px] text-slate-400 font-medium pt-3 border-t border-slate-200/60">
                Notification window: [PENDING: timeline]
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0066FF] text-white text-xs font-bold">
                    03
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    ENROLLMENT STAGE
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">
                  3. Pay by bank transfer and get enrolled
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  Admitted applicants settle tuition fees directly via designated institutional bank
                  transfer and receive cohort onboarding access.
                </p>
              </div>
              <p className="text-[11px] text-slate-400 font-medium pt-3 border-t border-slate-200/60">
                Institutional transfer to • Bank details [PENDING]
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-14 sm:py-20">
        <Container className="max-w-4xl">
          <div className="text-center mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
              ADMISSION FAQS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Frequently asked questions
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Key information regarding programme format, attendance, and requirements.
            </p>
          </div>

          <div className="space-y-3">
            <FaqAccordion
              question="What are the prerequisites for joining a cohort?"
              answer="Candidates should have a reliable computer, stable internet connectivity, and basic domain familiarity. Specific technical tracks require passing a foundational evaluation to ensure baseline aptitude and cohort alignment."
            />
            <FaqAccordion
              question="How does the admissions evaluation process work?"
              answer="Applications are reviewed on a rolling basis by our admissions panel. We evaluate candidate background, commitment readiness, and prerequisite comprehension before issuing an admission offer."
            />
            <FaqAccordion
              question="What payment methods and tuition options are accepted?"
              answer="Tuition is settled via verified institutional direct bank transfer upon receiving your formal admission notice. Flexible installment plans may be requested for qualified applicants."
            />
            <FaqAccordion
              question="Can I switch programmes or defer to a future cohort?"
              answer="Deferrals to a subsequent cohort intake can be requested up to 14 days prior to cohort orientation, subject to seat availability and admissions approval."
            />
          </div>
        </Container>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="pb-16 sm:pb-24">
        <Container className="max-w-7xl">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="rounded-[28px] bg-gradient-to-r from-blue-50/90 via-indigo-50/50 to-white border border-blue-100 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="max-w-xl">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
                JOIN A COHORT
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-950">
                Ready to accelerate your technical capability?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600">
                Join a curated cohort of builders, developers, and product minds in our upcoming intensive cohorts.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/services/consultation"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-6 py-3 text-xs sm:text-sm transition-all"
              >
                Schedule an Admission Call
              </Link>
              <Link
                href="/training/apply"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold px-6 py-3 text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Apply now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
