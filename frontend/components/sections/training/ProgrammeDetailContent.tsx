"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Lock,
  Mail,
  MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { getCohortStateConfig } from "@/lib/api/training";
import type { ProgrammeDetail } from "@/types/training";

/* ─── Track Abstract SVG Banners ────────────────────────────────────────── */
function TrackIllustration({ visual }: { visual: string }) {
  if (visual === "strategic-growth") {
    return (
      <svg className="w-full h-full opacity-60" viewBox="0 0 480 140" fill="none">
        <path d="M40 100C100 100 140 50 200 50C260 50 300 80 360 60C400 50 440 40 460 30" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M40 120C120 120 160 70 240 70C320 70 360 90 440 75" stroke="#818cf8" strokeWidth="1.5" />
        <circle cx="200" cy="50" r="6" fill="#38bdf8" />
        <circle cx="360" cy="60" r="6" fill="#818cf8" />
        <circle cx="120" cy="78" r="4" fill="#60a5fa" />
        <rect x="330" y="35" width="26" height="26" rx="5" stroke="#93c5fd" strokeWidth="1.2" />
        <path d="M80 90L90 80L100 90M420 45L430 35L440 45" stroke="#60a5fa" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }
  if (visual === "brand-strategy") {
    return (
      <svg className="w-full h-full opacity-60" viewBox="0 0 480 140" fill="none">
        <rect x="140" y="30" width="60" height="80" rx="8" stroke="#c084fc" strokeWidth="1.5" />
        <circle cx="270" cy="70" r="36" stroke="#a855f7" strokeWidth="1.5" />
        <ellipse cx="370" cy="70" rx="28" ry="40" stroke="#e879f9" strokeWidth="1.5" />
        <path d="M80 70H130M310 70H335" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="100" cy="70" r="10" stroke="#d946ef" strokeWidth="1" />
      </svg>
    );
  }
  if (visual === "engineering") {
    return (
      <svg className="w-full h-full opacity-60" viewBox="0 0 480 140" fill="none">
        <rect x="100" y="20" width="280" height="100" rx="10" stroke="#38bdf8" strokeWidth="1.5" />
        <line x1="100" y1="45" x2="380" y2="45" stroke="#38bdf8" strokeWidth="1" />
        <circle cx="118" cy="33" r="4" fill="#ef4444" />
        <circle cx="133" cy="33" r="4" fill="#eab308" />
        <circle cx="148" cy="33" r="4" fill="#22c55e" />
        <path d="M180 80L160 95L180 110M300 80L320 95L300 110M225 112L255 70" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className="w-full h-full opacity-60" viewBox="0 0 480 140" fill="none">
      <rect x="120" y="30" width="80" height="80" rx="40" stroke="#34d399" strokeWidth="1.5" />
      <rect x="185" y="40" width="140" height="60" rx="16" stroke="#2dd4bf" strokeWidth="1.5" fill="#0f172a" fillOpacity="0.5" />
      <circle cx="295" cy="70" r="12" fill="#10b981" />
      <path d="M80 70H120M325 70H370" stroke="#6ee7b7" strokeWidth="1" strokeDasharray="3 3" />
      <rect x="360" y="50" width="40" height="40" rx="8" stroke="#34d399" strokeWidth="1" />
    </svg>
  );
}

/* ─── FAQ Accordion ──────────────────────────────────────────────────────── */
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border border-slate-200/90 rounded-2xl bg-white overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-slate-900 hover:text-[#0066FF] transition-colors"
      >
        <span>{question}</span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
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
            <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Related Programme Mini-Card ────────────────────────────────────────── */
function RelatedCard({ p }: { p: ProgrammeDetail }) {
  const cfg = getCohortStateConfig(p.cohortState);
  return (
    <article className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden flex flex-col">
      {/* mini dark banner */}
      <div className="h-16 bg-gradient-to-r from-slate-950 via-slate-900 to-[#0B1536] relative overflow-hidden flex items-center px-4 gap-3">
        <div className="absolute inset-0 pointer-events-none opacity-50">
          <TrackIllustration visual={p.bannerVisual} />
        </div>
        <div className="relative z-10">
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-blue-400">{p.track}</span>
          <p className="text-[10px] font-bold text-slate-400">{p.trackNumber}</p>
        </div>
        <div className="relative z-10 ml-auto">
          <span className="rounded-full bg-white/10 border border-white/15 px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wide">
            {p.cohortId}
          </span>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${cfg.badgeClass}`}>
            <span className={`h-1 w-1 rounded-full ${cfg.dotClass}`} />
            <span>{cfg.label.split("•")[0].trim()}</span>
          </span>
        </div>
        <h4 className="text-sm font-extrabold text-slate-950 mb-1 leading-snug">{p.shortTitle}</h4>
        <div className="flex items-center gap-3 text-[10px] text-slate-500 mb-3">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.duration}</span>
          <span>{p.format}</span>
        </div>
        <Link
          href={`/training/programmes/${p.slug}`}
          className="mt-auto inline-flex items-center justify-center gap-1.5 text-[10px] font-bold text-[#0066FF] hover:underline"
        >
          View programme details <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </article>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────── */
interface Props {
  programme: ProgrammeDetail;
  relatedProgrammes: ProgrammeDetail[];
}

export default function ProgrammeDetailContent({ programme, relatedProgrammes }: Props) {
  const cfg = getCohortStateConfig(programme.cohortState);

  return (
    <div className="flex-1 flex flex-col bg-[#fafafa]">
      {/* ── Breadcrumb & Back ── */}
      <div className="bg-white border-b border-slate-200/80 py-3">
        <Container className="max-w-7xl">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Link href="/training" className="hover:text-slate-800 transition-colors">Training</Link>
            <span className="text-slate-300">/</span>
            <Link href="/training/programmes" className="hover:text-slate-800 transition-colors">Programmes</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 font-medium truncate">{programme.shortTitle}</span>
          </div>
        </Container>
      </div>

      <Container className="max-w-7xl py-10 sm:py-14 flex-1">
        {/* Back link */}
        <Link
          href="/training/programmes"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to programme details
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 xl:gap-14 items-start">
          {/* ── LEFT: Main Content ── */}
          <div className="space-y-10">
            {/* Dark Banner Header */}
            <div className="rounded-[24px] overflow-hidden border border-slate-800">
              <div className="h-36 sm:h-44 bg-gradient-to-r from-slate-950 via-slate-900 to-[#0B1536] relative overflow-hidden flex items-end p-6 gap-3">
                <div className="absolute inset-0 pointer-events-none">
                  <TrackIllustration visual={programme.bannerVisual} />
                </div>
                <div className="relative z-10 flex items-center justify-between w-full">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400 mb-0.5">
                      {programme.track}
                    </p>
                    <p className="text-xs font-bold text-slate-400">{programme.trackNumber}</p>
                  </div>
                  <span className="rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wide">
                    {programme.cohortId}
                  </span>
                </div>
              </div>
              <div className="bg-white p-6 sm:p-8 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${cfg.badgeClass}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
                    {cfg.label}
                  </span>
                  {programme.seatsStatusText && (
                    <span className="text-[11px] font-bold text-amber-600">{programme.seatsStatusText}</span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
                  {programme.title}
                </h1>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {programme.description}
                </p>
              </div>
            </div>

            {/* Programme Overview */}
            <motion.section
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mb-4">Programme Overview</h2>
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>{programme.overviewText}</p>
                {programme.overviewSecondary && <p>{programme.overviewSecondary}</p>}
              </div>
            </motion.section>

            {/* What You Will Learn — Curriculum Modules */}
            <motion.section
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mb-1">What you will learn</h2>
              {programme.curriculumSubtitle && (
                <p className="text-xs text-slate-500 mb-5">{programme.curriculumSubtitle}</p>
              )}
              <div className="space-y-3">
                {programme.curriculumModules.map((mod, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-5"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#0066FF] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-slate-900 mb-0.5">{mod.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{mod.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* How to Apply */}
            <motion.section
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="bg-white rounded-[24px] border border-slate-200/80 p-6 sm:p-8"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-2">
                ADMISSION PROCESS
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mb-1">How to apply</h2>
              <p className="text-xs text-slate-500 mb-8">
                [Sample text]: Three-step admission workflow for prospective candidates:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  {
                    num: "01",
                    label: "INTAKE STAGE",
                    title: "1. Apply",
                    body: "Submit your candidate application form during the active enrollment window with your background details and motivation statement.",
                    footer: "No public sign-up required · Direct application review",
                  },
                  {
                    num: "02",
                    label: "REVIEW STAGE",
                    title: "2. Joint selection decision",
                    body: "Admissions committee evaluates application materials against prerequisite expectations. Decisions are communicated directly via email.",
                    footer: "Notification window: [PENDING: timeline]",
                  },
                  {
                    num: "03",
                    label: "ENROLMENT STAGE",
                    title: "3. Pay by bank transfer and get enrolled",
                    body: "Admitted applicants settle tuition fees directly via designated institutional bank transfer and receive cohort onboarding access.",
                    footer: "Institutional transfer to · Bank details [PENDING]",
                  },
                ].map((step) => (
                  <div key={step.num} className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0066FF] text-white text-xs font-bold">
                          {step.num}
                        </span>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                          {step.label}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-950 mb-2">{step.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{step.body}</p>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium pt-3 mt-4 border-t border-slate-200/60">
                      {step.footer}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* FAQs */}
            <motion.section
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mb-1">Frequently Asked Questions</h2>
              <p className="text-xs text-slate-500 mb-5">
                Key information regarding programme format, attendance, and requirements.
              </p>
              <div className="space-y-3">
                {programme.faqs.map((faq, i) => (
                  <FaqItem key={i} question={faq.question} answer={faq.answer} />
                ))}
              </div>
            </motion.section>

            {/* Related Programmes */}
            {relatedProgrammes.length > 0 && (
              <motion.section
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={defaultViewport}
              >
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block mb-1">
                      COHORT 2027 INTAKE
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">Related Programmes</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Explore other specialisations within the Skilconomy cohort [Sample].
                    </p>
                  </div>
                  <Link
                    href="/training/programmes"
                    className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline shrink-0"
                  >
                    View all programmes <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {relatedProgrammes.map((rp) => (
                    <RelatedCard key={rp.slug} p={rp} />
                  ))}
                </div>
                <Link
                  href="/training/programmes"
                  className="inline-flex sm:hidden items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline mt-4"
                >
                  View all programmes <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.section>
            )}
          </div>

          {/* ── RIGHT: Sidebar CTA ── */}
          <div className="lg:sticky lg:top-24 space-y-5">
            {/* Apply / Waitlist Card */}
            <div className="rounded-[24px] border border-slate-200/90 bg-white overflow-hidden shadow-sm">
              {/* header strip */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-blue-200 mb-1">
                  {cfg.isWaitlist ? "Join the Waitlist" : "Apply to This Programme"}
                </p>
                <p className="text-white font-bold text-sm">
                  {cfg.isWaitlist
                    ? "Secure your priority seat for the next cohort intake."
                    : "Applications Open for January 2027"}
                </p>
              </div>

              <div className="p-5 space-y-4">
                {/* Status badge */}
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${cfg.badgeClass}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
                    {cfg.label}
                  </span>
                </div>

                {/* Metadata table */}
                <div className="space-y-2 py-3 border-t border-b border-slate-100 text-xs">
                  {[
                    { label: "Status", value: cfg.label.split("•").pop()?.trim() },
                    { label: "Duration", value: programme.duration },
                    { label: "Format", value: programme.format },
                    { label: "Tuition", value: programme.tuition },
                    { label: "Entry requirements", value: programme.entryRequirements },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between gap-3">
                      <span className="text-slate-400 shrink-0">{label}</span>
                      <span className="font-semibold text-slate-700 text-right">{value}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                {cfg.isWaitlist ? (
                  <Link
                    href={cfg.ctaHref(programme.slug)}
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 text-sm transition-all"
                  >
                    <Lock className="h-4 w-4" />
                    Join the Waitlist ↗
                  </Link>
                ) : (
                  <Link
                    href={cfg.ctaHref(programme.slug)}
                    className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold py-3.5 text-sm transition-all shadow-md shadow-blue-500/20 hover:scale-[1.01] active:scale-[0.99]"
                  >
                    Apply Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                <p className="text-[10px] text-center text-slate-400">
                  {cfg.isWaitlist
                    ? "No payment required today. Waitlist reservation for priority allocation only."
                    : "Applying now does not guarantee a place. You pay only after admission verification is completed."}
                </p>

                {/* Sanctioned Transparency note */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1">
                  <p className="text-[10px] font-bold text-slate-700 flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    Sanctioned Transparency Note
                  </p>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    [PENDING: Sanctioned temporary note for admissions clarification or important caveats to be displayed here as required.]
                  </p>
                </div>

                {/* Need institutional advising? */}
                <div className="pt-1">
                  <p className="text-[10px] font-bold text-slate-700 mb-1">Need institutional advising?</p>
                  <p className="text-[10px] text-slate-500 mb-2 leading-relaxed">
                    Specialist counsellors available for queries about entry, schedule, and programme fit.
                  </p>
                  <Link
                    href="/services/consultation"
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold text-[#0066FF] hover:underline"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Request a consultation →
                  </Link>
                </div>
              </div>
            </div>

            {/* Enterprise & Institutional Liaison */}
            <div className="rounded-[24px] border border-slate-200/80 bg-white p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0066FF]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 mb-0.5">Enterprise &amp; Institutional Liaison</p>
                  <p className="text-[10px] text-slate-500 leading-relaxed mb-2">
                    Are you registering seats for teams greater than 10? Contact our corporate admission desk.
                  </p>
                  {programme.liaisonEmail ? (
                    <a
                      href={`mailto:${programme.liaisonEmail}`}
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0066FF] hover:underline"
                    >
                      {programme.liaisonEmail} ↗
                    </a>
                  ) : (
                    <span className="text-[10px] text-slate-400">[PENDING: Liaison Email] ↗</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
