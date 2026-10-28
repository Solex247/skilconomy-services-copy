"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronDown,
  Layers,
  ArrowRight,
  Shield,
  HelpCircle,
  FileCheck,
  Send,
  Building2,
  Lock,
} from "lucide-react";
import TrainingApplyModal from "@/components/sections/training/TrainingApplyModal";

export type ProgrammeLifecycleState =
  | "open"
  | "coming_soon"
  | "closing"
  | "full"
  | "admissions"
  | "in_progress"
  | "completed";

const LIFECYCLE_STATES = [
  { id: "open", label: "1. Applications Open", badgeText: "Applications Open", badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { id: "coming_soon", label: "2. Coming Soon", badgeText: "Coming Soon", badgeColor: "bg-amber-50 text-amber-800 border-amber-200" },
  { id: "closing", label: "3. Applications Closing", badgeText: "Applications Closing", badgeColor: "bg-amber-50 text-amber-800 border-amber-200" },
  { id: "full", label: "4. Open but Full", badgeText: "Open but Full", badgeColor: "bg-purple-50 text-purple-700 border-purple-200" },
  { id: "admissions", label: "5. Admissions in Progress", badgeText: "Admissions in Progress", badgeColor: "bg-blue-50 text-blue-700 border-blue-200" },
  { id: "in_progress", label: "6. In Progress", badgeText: "Cohort in Session", badgeColor: "bg-slate-100 text-slate-700 border-slate-200" },
  { id: "completed", label: "7. Completed", badgeText: "Completed", badgeColor: "bg-slate-100 text-slate-700 border-slate-200" },
] as const;

const MODULES = [
  {
    title: "Audience Segmentation & Strategic Funnel Architecture",
    description:
      "[Sample]: Mapping user intent across awareness, consideration, and conversion stages with audience persona frameworks.",
  },
  {
    title: "Search Engine Visibility & Organic Discovery",
    description:
      "[Sample]: On-page optimization, technical search architecture, crawl budget fundamentals, and content keyword clustering.",
  },
  {
    title: "Paid Media Planning, Bidding & Budget Allocation",
    description:
      "[Sample]: Multi-network ad campaign deployment, targeting configurations, bid optimization parameters, and creative iteration testing.",
  },
  {
    title: "Performance Analytics, Attribution & Executive Reporting",
    description:
      "[Sample]: Event tracking instrumentation, conversion attribution models, visitor behavior analytics, and dashboarding for executive.",
  },
  {
    title: "Email Marketing Automation & Retention Funnels",
    description:
      "[Sample]: Lifecycle nurturing campaigns, deliverability best practices, behavioral trigger sequences, and subscriber list segmentation.",
  },
];

const FAQS = [
  {
    q: "What are the entry prerequisites for this programme?",
    a: "[Sample text]: Entry requirements are [PENDING: institutional guidelines]. Basic computer literacy, consistent internet access, and proficiency in written and spoken English are standard specifications for all introductory programmes.",
  },
  {
    q: "How is programme instruction and format delivered?",
    a: "[Sample text]: Instruction is delivered via live interactive cohort seminars, structured practicum assignments, weekly technical workshops, and direct mentor code critiques in digital studios.",
  },
  {
    q: "What is the policy regarding tuition payment and refunds?",
    a: "[Sample text]: Tuition is paid exclusively via institutional bank transfer following official admission offer verification. Full refunds are eligible up to 14 business days prior to cohort commencement.",
  },
];

const RELATED_PROGRAMMES = [
  {
    slug: "branding-and-social-media-management",
    track: "Creative Track",
    title: "Branding and Social Media Management",
    description:
      "[Sample]: Brand equity strategy, corporate voice governance, multi-channel reactive management, and enterprise community operations.",
    intake: "Jan 2027",
    tuition: "[PENDING]",
  },
  {
    slug: "full-stack-web-and-app-development",
    track: "Engineering Track",
    title: "Full-Stack Web and App Development",
    description:
      "[Sample]: Enterprise software engineering across scalable backend APIs, responsive web interfaces, state architecture, and CI/CD pipelines.",
    intake: "Jan 2027",
    tuition: "[PENDING]",
  },
  {
    slug: "ui-ux-design",
    track: "Product Design",
    title: "UI/UX Design",
    description:
      "[Sample]: Design system foundations, interactive prototyping, user research methodologies, WCAG accessibility, and heuristic auditing.",
    intake: "Jan 2027",
    tuition: "[PENDING]",
  },
];

export default function ProgrammeDetailContent({ slug = "digital-marketing" }: { slug?: string }) {
  const [activeState, setActiveState] = React.useState<ProgrammeLifecycleState>("open");
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [applyModalOpen, setApplyModalOpen] = React.useState(false);

  const currentStateConfig =
    LIFECYCLE_STATES.find((s) => s.id === activeState) || LIFECYCLE_STATES[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          1. QA INTERACTIVE COHORT SIMULATOR BAR AT TOP
         ──────────────────────────────────────────────────────────── */}
      <section
        aria-label="Interactive Cohort Simulator"
        className="sticky top-0 z-30 w-full border-b border-blue-200/90 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-xs"
      >
        <Container className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-slate-700">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span>INTERACTIVE COHORT SIMULATOR: Cycle through key lifecycle states for this format:</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {LIFECYCLE_STATES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveState(s.id as ProgrammeLifecycleState)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  activeState === s.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          2. HEADER & BREADCRUMBS
         ──────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-200/80 bg-white pt-10 pb-12 sm:pt-14 sm:pb-14">
        <Container className="max-w-7xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <li>
                <Link href="/training" className="hover:text-blue-600 transition-colors">
                  Training
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/training/programmes" className="hover:text-blue-600 transition-colors">
                  Programmes
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-slate-800" aria-current="page">
                Digital Marketing [Sample]
              </li>
            </ol>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              Training Programme
            </span>
            <Badge variant="outline" className="border-slate-200 text-slate-500 text-xs font-mono">
              SAMPLE TEMPLATE
            </Badge>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            Digital Marketing <span className="text-slate-400 font-normal text-2xl sm:text-3xl">[Sample]</span>
          </h1>

          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            A comprehensive, execution-driven programme designed to develop disciplined digital marketing competence across multi-channel campaign planning, audience analytics, and conversion frameworks.
          </p>
        </Container>
      </header>

      {/* ────────────────────────────────────────────────────────────
          3. MAIN CONTENT: 2 COLUMNS (OVERVIEW + STICKY SIDEBAR)
         ──────────────────────────────────────────────────────────── */}
      <Container className="mt-10 sm:mt-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* ────────────────────────────────────────────────────────
              LEFT COLUMN: CURRICULUM, WHAT YOU WILL LEARN, HOW TO APPLY, FAQS
             ──────────────────────────────────────────────────────── */}
          <main className="lg:col-span-8 space-y-10">
            {/* CARD 1: PROGRAMME OVERVIEW */}
            <article className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
                Programme Overview
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-mono">
                <p>
                  [Sample text]: The Digital Marketing programme at Skilconomy provides structured, rigorous instruction covering modern acquisition channels, digital market positioning, and performance reporting. Learners work through end-to-end campaign architecture, search visibility, paid media operations, and data-backed creative testing within institutional guidelines.
                </p>
                <p>
                  Instruction emphasizes reproducible methodologies, analytics integrity, and multi-channel campaign orchestration. Participants develop structured competency with core industry toolchains, compliance standards, and reporting protocols without speculative promises or anecdotal shortcuts.
                </p>
              </div>
            </article>

            {/* CARD 2: WHAT YOU WILL LEARN */}
            <article className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-xs space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
                  What you will learn
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Structured curriculum modules and core competencies [Sample Outline]:
                </p>
              </div>

              <div className="space-y-3">
                {MODULES.map((mod, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50"
                  >
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono mt-1 leading-relaxed">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* CARD 3: HOW TO APPLY (3 STEPS) */}
            <article className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-xs space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
                  How to apply
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Our three-step admission workflow for prospective candidates:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {/* Step 1 */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-blue-600 text-white font-mono font-bold text-xs">
                      01
                    </span>
                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase">
                      INTAKE STAGE
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-950">1. Apply</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Submit your candidate application form during the active enrollment window with your background details and motivation statement.
                  </p>
                  <p className="text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-100">
                    No public sign-up required • Direct application review
                  </p>
                </div>

                {/* Step 2 */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-600 text-white font-mono font-bold text-xs">
                      02
                    </span>
                    <span className="text-[10px] font-mono font-bold text-indigo-700 uppercase">
                      REVIEW STAGE
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-950">2. Admission decision</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Admissions committee evaluates application materials against prerequisite expectations. Decisions are communicated directly via email.
                  </p>
                  <p className="text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-100">
                    Notification window: [PENDING: timeline]
                  </p>
                </div>

                {/* Step 3 */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-cyan-700 text-white font-mono font-bold text-xs">
                      03
                    </span>
                    <span className="text-[10px] font-mono font-bold text-cyan-800 uppercase">
                      ENROLLMENT STAGE
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-950">3. Pay by bank transfer and get enrolled</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Admitted applicants settle tuition fees directly via designated institutional bank transfer and receive cohort onboarding access.
                  </p>
                  <p className="text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-100">
                    Institutional transfers • Bank details [PENDING]
                  </p>
                </div>
              </div>
            </article>

            {/* CARD 4: FAQS */}
            <article className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-xs space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Key information regarding programme format, attendance, and requirements:
                </p>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-100 bg-slate-50/60 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between p-4 text-left text-xs sm:text-sm font-bold text-slate-900"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-400 transition-transform ${
                            isOpen ? "rotate-180 text-blue-600" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 text-xs text-slate-600 font-mono leading-relaxed border-t border-slate-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          </main>

          {/* ────────────────────────────────────────────────────────
              RIGHT COLUMN: STICKY COHORT DETAILS SIDEBAR
             ──────────────────────────────────────────────────────── */}
          <aside className="lg:col-span-4 sticky top-24 space-y-6">
            {/* COHORT DETAILS CARD */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  COHORT DETAILS
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${currentStateConfig.badgeColor}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {currentStateConfig.badgeText}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-slate-950">
                  Intake January 2027
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Application &amp; candidate admission phase
                </p>
              </div>

              {/* Specs Rows */}
              <div className="space-y-3 pt-2 text-xs font-mono">
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Start date</span>
                  <span className="font-semibold text-slate-800">[PENDING]</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Duration</span>
                  <span className="font-semibold text-slate-800">[PENDING]</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Format</span>
                  <span className="font-semibold text-slate-800">[PENDING]</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Tuition</span>
                  <span className="font-semibold text-slate-800">[PENDING]</span>
                </div>
                <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Entry requirements</span>
                  <span className="font-semibold text-slate-800">[PENDING]</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                {activeState === "open" || activeState === "closing" ? (
                  <Button
                    onClick={() => setApplyModalOpen(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs h-10 shadow-sm"
                  >
                    Apply now
                  </Button>
                ) : activeState === "full" ? (
                  <Button
                    onClick={() => setApplyModalOpen(true)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs h-10 shadow-sm"
                  >
                    <Lock className="h-3.5 w-3.5 mr-1.5" />
                    Join the Waitlist
                  </Button>
                ) : (
                  <Button
                    disabled
                    variant="outline"
                    className="w-full border-slate-200 text-slate-400 text-xs h-10"
                  >
                    {activeState === "coming_soon"
                      ? "Coming Soon"
                      : activeState === "in_progress"
                      ? "Cohort in Session"
                      : "Applications Closed"}
                  </Button>
                )}
              </div>

              <div className="text-center text-xs text-slate-500">
                <span>Questions about intake? </span>
                <Link href="/services/consultation" className="font-semibold text-blue-600 hover:underline">
                  Request a consultation
                </Link>
              </div>

              {/* Institutional Transparency Note */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <Shield className="h-3.5 w-3.5 text-blue-600" />
                  <span>Institutional Transparency Note</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed font-mono">
                  Admission does not guarantee employment, academic outcomes, or commercial connection. Candidates are evaluated on documented prerequisite fitness.
                </p>
              </div>
            </div>

            {/* NEED INSTITUTIONAL ADVISING CARD */}
            <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-blue-50/40 p-6 shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                Need institutional advising?
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Speak with an academic advisor regarding syllabus coverage, corporate sponsorships, or cohort pacing.
              </p>
              <Link
                href="/services/consultation"
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                <span>Request academic consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        {/* ────────────────────────────────────────────────────────────
            4. RELATED PROGRAMMES (3 Cards)
           ──────────────────────────────────────────────────────────── */}
        <section aria-labelledby="related-programmes-heading" className="mt-20 sm:mt-24 pt-12 border-t border-slate-200">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                TRAINING PORTFOLIO
              </span>
              <h2 id="related-programmes-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Related Programmes
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Explore other specialized training tracks offered at Skilconomy [All Samples]:
              </p>
            </div>

            <Link
              href="/training/programmes"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              View all programmes
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RELATED_PROGRAMMES.map((rel) => (
              <div
                key={rel.slug}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between transition-all hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-wider">
                      {rel.track}
                    </span>
                    <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200">
                      Sample
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-slate-950">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-mono">
                    {rel.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>Intake: <strong className="text-slate-800">{rel.intake}</strong></span>
                    <span>Tuition: <strong className="text-slate-800">{rel.tuition}</strong></span>
                  </div>

                  <Button
                    variant="outline"
                    asChild
                    className="w-full text-xs border-slate-200 text-blue-600 hover:bg-blue-50 font-semibold"
                  >
                    <Link href={`/training/programmes/${rel.slug}`}>
                      View programme details
                      <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>

      {/* Application Modal */}
      <TrainingApplyModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        defaultProgramme={slug}
      />
    </div>
  );
}
