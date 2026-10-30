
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
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import type { ProgrammeDetail } from "@/types/training";
import { getCohortStateConfig } from "@/lib/api/training";

interface ProgrammesListContentProps {
  programmes: ProgrammeDetail[];
}

/* ── Abstract SVG Banner Illustrations ─────────────────────────────── */

function TrackIllustration({ visual }: { visual: string }) {
  if (visual === "strategic-growth") {
    return (
      <svg
        aria-hidden="true"
        className="h-full w-full opacity-60"
        viewBox="0 0 240 80"
        fill="none"
      >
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
        <rect
          x="170"
          y="22"
          width="16"
          height="16"
          rx="3"
          stroke="#93c5fd"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (visual === "brand-strategy") {
    return (
      <svg
        aria-hidden="true"
        className="h-full w-full opacity-60"
        viewBox="0 0 240 80"
        fill="none"
      >
        <rect
          x="70"
          y="20"
          width="30"
          height="40"
          rx="4"
          stroke="#c084fc"
          strokeWidth="1.5"
        />
        <circle
          cx="130"
          cy="40"
          r="18"
          stroke="#a855f7"
          strokeWidth="1.5"
        />
        <ellipse
          cx="180"
          cy="40"
          rx="14"
          ry="20"
          stroke="#e879f9"
          strokeWidth="1.5"
        />
        <path
          d="M40 40H60M150 40H165"
          stroke="#94a3b8"
          strokeWidth="1.2"
          strokeDasharray="2 2"
        />
      </svg>
    );
  }

  if (visual === "engineering") {
    return (
      <svg
        aria-hidden="true"
        className="h-full w-full opacity-60"
        viewBox="0 0 240 80"
        fill="none"
      >
        <rect
          x="50"
          y="15"
          width="140"
          height="50"
          rx="6"
          stroke="#38bdf8"
          strokeWidth="1.5"
        />
        <line
          x1="50"
          y1="28"
          x2="190"
          y2="28"
          stroke="#38bdf8"
          strokeWidth="1"
        />
        <circle cx="62" cy="22" r="2" fill="#ef4444" />
        <circle cx="70" cy="22" r="2" fill="#eab308" />
        <circle cx="78" cy="22" r="2" fill="#22c55e" />
        <path
          d="M100 45L90 52L100 59M140 45L150 52L140 59M115 62L125 42"
          stroke="#60a5fa"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="h-full w-full opacity-60"
      viewBox="0 0 240 80"
      fill="none"
    >
      <rect
        x="60"
        y="20"
        width="40"
        height="40"
        rx="20"
        stroke="#34d399"
        strokeWidth="1.5"
      />
      <rect
        x="90"
        y="25"
        width="70"
        height="30"
        rx="8"
        stroke="#2dd4bf"
        strokeWidth="1.5"
        fill="#0f172a"
        fillOpacity="0.5"
      />
      <circle cx="145" cy="40" r="6" fill="#10b981" />
      <path
        d="M40 40H60M160 40H180"
        stroke="#6ee7b7"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

/* ── FAQ Accordion ─────────────────────────────────────────────────── */

function FaqAccordion({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = React.useState(false);
  const reducedMotion = useReducedMotion();
  const panelId = React.useId();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-slate-900 transition-colors hover:text-[#0066FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066FF] sm:text-base"
      >
        <span>{question}</span>

        {open ? (
          <ChevronUp
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-slate-500"
          />
        ) : (
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-slate-500"
          />
        )}
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={
              reducedMotion ? false : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            transition={
              reducedMotion ? { duration: 0 } : { duration: 0.2 }
            }
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 px-5 pb-5 pt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Shared CTA Button Classes ─────────────────────────────────────── */

const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0066FF] px-6 py-3 text-sm font-bold text-white shadow-sm shadow-blue-500/20 transition-all hover:bg-[#0052CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2 active:scale-[0.98]";

const secondaryButtonClass =
  "inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2";

/* ── Programme Catalogue Page ──────────────────────────────────────── */

export default function ProgrammesListContent({
  programmes,
}: ProgrammesListContentProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-[#fafafa] text-slate-900">
      {/* ── Page Header and Admissions Banner ── */}
      <section className="border-b border-slate-200/80 bg-white pb-12 pt-10 sm:pb-16 sm:pt-">
        <Container className="max-w-7xl">
          <div className="mb-8 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-2xl border border-blue-200/70 bg-blue-50 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF]">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              <span>2027 Intake</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[44px]">
              Programmes
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Explore our available training programmes, compare learning
              formats and durations, and find a programme aligned with your
              professional development goals.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-2xl bg-blue-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0066FF]">
                  January 2027 Intake
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-2xl bg-emerald-500"
                  />
                  Explore Programmes
                </span>
              </div>

              <h2 className="text-xl font-extrabold leading-snug text-slate-950 sm:text-2xl">
                Find Your Next Learning Path
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore the catalogue and review the details of each
                programme before submitting an application.
              </p>

              <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]"
                />
                <span>
                  Programme availability, admission requirements and fees
                  should be confirmed on the relevant programme page.
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/services/consultation"
                className={secondaryButtonClass}
              >
                Request a Consultation
              </Link>

              <Link href="/training/apply" className={primaryButtonClass}>
                Apply Now
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Programme Catalogue Grid ── */}
      <section
        aria-labelledby="available-programmes-heading"
        className="py-12 sm:py-16"
      >
        <Container className="max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="available-programmes-heading"
                className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
              >
                Available Programmes
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Compare programme details and choose a learning path that
                matches your goals.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 sm:self-auto">
              <ShieldCheck
                aria-hidden="true"
                className="h-4 w-4 text-[#0066FF]"
              />
              <span>
                {programmes.length}{" "}
                {programmes.length === 1 ? "programme" : "programmes"}
              </span>
            </div>
          </div>

          {programmes.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
              {programmes.map((p) => {
                const stateCfg = getCohortStateConfig(p.cohortState);
                const isWaitlist = stateCfg.isWaitlist;

                return (
                  <article
                    key={p.id}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                  >
                    {/* Programme Banner */}
                    <div className="relative flex h-24 w-full items-center justify-between overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-[#0B1536] p-4">
                      <div className="pointer-events-none absolute inset-0">
                        <TrackIllustration visual={p.bannerVisual} />
                      </div>

                      <div className="relative z-10 min-w-0">
                        <span className="block truncate text-[10px] font-extrabold uppercase tracking-widest text-blue-300">
                          {p.track}
                        </span>
                        <p className="mt-1 text-[11px] font-semibold text-slate-400">
                          {p.trackNumber}
                        </p>
                      </div>

                      <div className="relative z-10 shrink-0">
                        <span className="inline-flex max-w-[100px] truncate rounded-2xl border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                          {p.cohortId}
                        </span>
                      </div>
                    </div>

                    {/* Programme Details */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-2xl border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${stateCfg.badgeClass}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-2xl ${stateCfg.dotClass}`}
                          />
                          {stateCfg.label}
                        </span>

                        {p.seatsStatusText && (
                          <span
                            className={`text-[10px] font-bold ${p.cohortState === "applications_closing"
                                ? "text-amber-600"
                                : "text-[#0066FF]"
                              }`}
                          >
                            {p.seatsStatusText}
                          </span>
                        )}
                      </div>

                      <h3 className="mb-2 text-lg font-extrabold leading-snug tracking-tight text-slate-950">
                        {p.shortTitle}
                      </h3>

                      <p className="mb-5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                        {p.description}
                      </p>

                      {/* Programme Metadata */}
                      <dl className="mt-auto space-y-3 border-y border-slate-100 py-4 text-xs">
                        <div className="flex items-start justify-between gap-3">
                          <dt className="flex shrink-0 items-center gap-1.5 text-slate-500">
                            <Clock
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                            Duration
                          </dt>
                          <dd className="text-right font-semibold text-slate-800">
                            {p.duration}
                          </dd>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <dt className="text-slate-500">Format</dt>
                          <dd className="text-right font-semibold text-slate-800">
                            {p.format}
                          </dd>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <dt className="text-slate-500">Tuition</dt>
                          <dd className="text-right font-semibold text-slate-800">
                            {p.tuition}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Programme Actions */}
                    <div className="mt-auto grid grid-cols-1 gap-2 px-5 pb-5 sm:grid-cols-2">
                      <Link
                        href={`/training/programmes/${p.slug}`}
                        className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-[#0066FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
                      >
                        View Programme
                      </Link>

                      {isWaitlist ? (
                        <Link
                          href={`/training/programmes/${p.slug}/waitlist`}
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-slate-900 px-3 py-2.5 text-center text-xs font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-700 focus-visible:ring-offset-2"
                        >
                          <Lock
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                          />
                          <span>Join Waitlist</span>
                        </Link>
                      ) : (
                        <Link
                          href={`/training/apply?programme=${encodeURIComponent(p.slug)}`}
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-[#0066FF] px-3 py-2.5 text-center text-xs font-bold text-white shadow-sm shadow-blue-500/20 transition-colors hover:bg-[#0052CC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] focus-visible:ring-offset-2"
                        >
                          <span>Apply</span>
                          <ArrowRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                          />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#0066FF]">
                <Sparkles aria-hidden="true" className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-bold text-slate-950">
                Programmes are being prepared
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                There are no programmes to display at the moment. Please
                check back soon or contact our team for more information.
              </p>

              <Link
                href="/contact"
                className={`${primaryButtonClass} mt-6`}
              >
                Contact Us
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          )}
        </Container>
      </section>

      {/* ── How to Apply ── */}
      <section className="border-y border-slate-200/80 bg-white py-12 sm:py-16">
        <Container className="max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <span className="mb-2 block text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF]">
              ADMISSION PROCESS
            </span>

            <h2 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">
              How to Apply
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Review the programme, submit your application and follow the
              admission instructions provided by the training team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0066FF] text-xs font-bold text-white">
                    01
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    APPLICATION
                  </span>
                </div>

                <h3 className="mb-2 text-base font-bold text-slate-950">
                  Submit Your Application
                </h3>

                <p className="text-sm leading-6 text-slate-600">
                  Choose a programme and complete the application form with
                  the requested background information and motivation.
                </p>
              </div>

              <p className="mt-6 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500">
                Start with the programme that fits your goals.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0066FF] text-xs font-bold text-white">
                    02
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    REVIEW
                  </span>
                </div>

                <h3 className="mb-2 text-base font-bold text-slate-950">
                  Application Review
                </h3>

                <p className="text-sm leading-6 text-slate-600">
                  Your application is reviewed against the relevant
                  programme requirements. Follow the instructions
                  communicated by the admissions team.
                </p>
              </div>

              <p className="mt-6 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500">
                Follow-up instructions will be communicated directly.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0066FF] text-xs font-bold text-white">
                    03
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    ENROLMENT
                  </span>
                </div>

                <h3 className="mb-2 text-base font-bold text-slate-950">
                  Confirm Your Enrolment
                </h3>

                <p className="text-sm leading-6 text-slate-600">
                  If admitted, review your admission offer, confirm the
                  applicable tuition and payment instructions, and follow
                  the onboarding steps provided.
                </p>
              </div>

              <p className="mt-6 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500">
                Follow the official admission and payment instructions.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Frequently Asked Questions ── */}
      <section className="py-14 sm:py-20">
        <Container className="max-w-4xl">
          <div className="mb-10 text-center">
            <span className="mb-2 block text-[11px] font-extrabold uppercase tracking-widest text-[#0066FF]">
              ADMISSION FAQs
            </span>

            <h2 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Important information to help you prepare for your
              application.
            </p>
          </div>

          <div className="space-y-3">
            <FaqAccordion
              question="What do I need before applying?"
              answer="Review the requirements listed on your chosen programme page. Requirements may differ by programme, so check the relevant details before submitting your application."
            />

            <FaqAccordion
              question="How does the admission process work?"
              answer="Submit your application and follow the instructions provided by the training team. The team will communicate any further requirements and the outcome of your application."
            />

            <FaqAccordion
              question="How much does a programme cost?"
              answer="Tuition information is displayed on each programme card and its detail page. Confirm the applicable fee and official payment instructions before making a payment."
            />

            <FaqAccordion
              question="Can I apply for more than one programme?"
              answer="Check the application instructions or contact the training team to confirm whether multiple programme applications are supported for the intake."
            />

            <FaqAccordion
              question="What happens after I am admitted?"
              answer="Follow the instructions in your admission communication to confirm your enrolment, complete any required payment steps and receive onboarding information."
            />

            <FaqAccordion
              question="What if a programme is full?"
              answer="If a programme offers a waitlist, use its Join Waitlist option to view the relevant instructions. Otherwise, contact the training team to ask about availability."
            />
          </div>
        </Container>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="pb-16 sm:pb-24">
        <Container className="max-w-7xl">
          <motion.div
            variants={fadeUpVariants}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={defaultViewport}
            className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50/90 via-indigo-50/50 to-white p-7 sm:p-10 md:flex-row md:items-center"
          >
            <div className="max-w-2xl">
              <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF]">
                YOUR NEXT STEP
              </span>

              <h2 className="text-xl font-extrabold leading-snug text-slate-950 sm:text-2xl lg:text-3xl">
                Ready to explore your next learning opportunity?
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Explore the available programmes or contact our team if
                you need help choosing a learning path.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/contact"
                className={secondaryButtonClass}
              >
                Contact Us
              </Link>

              <Link
                href="/training/apply"
                className={primaryButtonClass}
              >
                Apply Now
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
