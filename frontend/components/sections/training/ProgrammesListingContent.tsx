"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Clock,
  Calendar,
  CheckCircle2,
  Lock,
  ArrowRight,
  ChevronDown,
  Layers,
  Code,
  Megaphone,
  Palette,
  ExternalLink,
  Shield,
  HelpCircle,
} from "lucide-react";
import TrainingApplyModal from "@/components/sections/training/TrainingApplyModal";

export type CohortFilter =
  | "all"
  | "open"
  | "closing"
  | "admissions"
  | "in_progress"
  | "completed";

export const COHORTS_DATA = [
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    track: "Track 01: STRATEGIC GROWTH",
    badgeTrack: "STRATEGIC GROWTH",
    pace: "Full-Time",
    title: "Digital Marketing",
    icon: Megaphone,
    status: "open",
    statusText: "January 2027 • Applications open",
    cohortId: "Cohort 2027.1",
    seatsInfo: "Active enrollment",
    description:
      "[PENDING: approved programme description. Comprehensive hands-on curriculum covers digital acquisition, search engine optimization, full-funnel analytics, and performance marketing infrastructure.]",
    duration: "12 Weeks",
    format: "[PENDING: Live Online + Mentorship]",
    tuition: "[PENDING: Verified Schedule]",
    buttonText: "Apply for This Programme",
    isWaitlist: false,
    headerGradient: "from-blue-900 via-slate-900 to-indigo-950",
  },
  {
    id: "branding-social-media",
    slug: "branding-and-social-media-management",
    track: "Track 02: BRAND STRATEGY",
    badgeTrack: "BRAND STRATEGY",
    pace: "Part-Time",
    title: "Branding and Social Media Management",
    icon: Palette,
    status: "open",
    statusText: "January 2027 • Applications open",
    cohortId: "Cohort 2027.1",
    seatsInfo: "Active enrollment",
    description:
      "[PENDING: approved programme description. Studio practice in corporate identity design, multi-platform brand governance, viral social content engines, and community narrative design.]",
    duration: "[PENDING: 10 Weeks]",
    format: "[PENDING: Hybrid & Studio Critiques]",
    tuition: "[PENDING: Verified Schedule]",
    buttonText: "Apply for This Programme",
    isWaitlist: false,
    headerGradient: "from-slate-900 via-indigo-950 to-blue-950",
  },
  {
    id: "full-stack-web-app",
    slug: "full-stack-web-and-app-development",
    track: "Track 03: ENGINEERING",
    badgeTrack: "ENGINEERING",
    pace: "Full-Time",
    title: "Full-Stack Web and App Development",
    icon: Code,
    status: "closing",
    statusText: "January 2027 • Applications closing soon",
    cohortId: "Cohort 2027.1",
    seatsInfo: "Final 4 seats",
    description:
      "[PENDING: approved programme description. Deep immersion in modern TypeScript, full-stack frameworks, microservice orchestration, database design, and enterprise cloud continuous integration.]",
    duration: "[PENDING: 16 Weeks]",
    format: "[PENDING: Intensive Lab Practicum]",
    tuition: "[PENDING: Verified Schedule]",
    buttonText: "Apply for This Programme",
    isWaitlist: false,
    headerGradient: "from-blue-950 via-slate-900 to-cyan-950",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    track: "Track 04: PRODUCT SYSTEMS",
    badgeTrack: "PRODUCT SYSTEMS",
    pace: "Part-Time",
    title: "UI/UX Design",
    icon: Layers,
    status: "completed",
    statusText: "Cohort full • Applications closed",
    cohortId: "Cohort 2027.1",
    seatsInfo: "Waitlist active",
    description:
      "[PENDING: approved programme description. Comprehensive training in user research protocols, high-fidelity Figma component systems, interactive prototyping, and accessible design governance.]",
    duration: "[PENDING: 12 Weeks]",
    format: "[PENDING: Design Studio Practice]",
    tuition: "[PENDING: Verified Schedule]",
    buttonText: "Join the Waitlist",
    isWaitlist: true,
    headerGradient: "from-slate-950 via-slate-900 to-indigo-950",
  },
];

const FAQS = [
  {
    q: "What are the entry prerequisites for this programme?",
    a: "Candidates should possess a foundational literacy in software tools, general analytical capability, and the requisite time commitment to participate in weekly live lectures, applied practicums, and cohort reviews. Specific requirements are detailed on individual programme pages.",
  },
  {
    q: "How is programme instruction and format delivered?",
    a: "Curricula combine weekly live technical lectures, hands-on lab practicums, industry-grade project deliverables, and structured mentor office hours. Sessions are held in interactive digital studios with cloud environment access provided.",
  },
  {
    q: "What is the policy regarding tuition payment and refunds?",
    a: "Tuition settlement is conducted via institutional bank transfer once an admission offer is issued. Refund eligibility is governed by our formal Refund Policy: 100% refund up to 14 days before cohort start, subject to published terms.",
  },
  {
    q: "Can I switch programmes or defer to a future cohort?",
    a: "Cohort deferral requests submitted prior to the start of instruction can be reviewed by the admissions committee, allowing candidates to transfer enrollment credits to the next scheduled semester cycle.",
  },
];

export default function ProgrammesListingContent() {
  const [filter, setFilter] = React.useState<CohortFilter>("all");
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [selectedProgramme, setSelectedProgramme] = React.useState<string>("digital-marketing");

  const filteredCohorts = COHORTS_DATA.filter((cohort) => {
    if (filter === "all") return true;
    if (filter === "open") return cohort.status === "open";
    if (filter === "closing") return cohort.status === "closing";
    if (filter === "completed") return cohort.status === "completed";
    return true;
  });

  const handleApplyClick = (programmeId: string) => {
    setSelectedProgramme(programmeId);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          1. QA SIMULATOR / FILTER BAR AT TOP
         ──────────────────────────────────────────────────────────── */}
      <section
        aria-label="Interactive Cohort Simulator"
        className="sticky top-0 z-30 w-full border-b border-blue-200/90 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-xs"
      >
        <Container className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-slate-700">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span>INTERACTIVE COHORT SIMULATOR: Filter by lifecycle status</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "all", label: "All Cohorts" },
              { id: "open", label: "Applications Open" },
              { id: "closing", label: "Applications Closing" },
              { id: "admissions", label: "Admissions in Progress" },
              { id: "in_progress", label: "In Progress" },
              { id: "completed", label: "Completed" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id as CohortFilter)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  filter === item.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          2. HEADER SECTION
         ──────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-200/80 bg-white pt-10 pb-12 sm:pt-14 sm:pb-14">
        <Container className="max-w-7xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 mb-3">
            <Sparkles className="h-3 w-3" />
            <span>All Specialized Technical Curricula</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            Programmes
          </h1>

          <p className="mt-3 text-sm sm:text-base font-mono text-slate-500">
            [PENDING: approved upcoming programmes]
          </p>

          {/* Featured Winter Cohort Announcement Card */}
          <div className="mt-8 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50/90 via-white to-blue-50/50 p-6 sm:p-7 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-blue-300 bg-white text-blue-800 text-[11px] font-bold">
                    Intake: Jan 2027
                  </Badge>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Applications Open
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
                  Admissions Open for Winter 2027 Cohort
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                  Application window is open across select faculties. Step into our industry-standard skills ecosystem.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" asChild className="text-xs border-slate-300 hover:bg-white">
                  <a href="#available-cohorts">Explore Curricula</a>
                </Button>
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm">
                  <Link href="/training/apply">
                    Apply now
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-blue-100 flex items-center gap-2 text-[11px] font-mono text-slate-500">
              <Shield className="h-3.5 w-3.5 text-blue-600 shrink-0" />
              <span>Strict admission verification criteria apply to ensure class quality.</span>
            </div>
          </div>
        </Container>
      </header>

      {/* ────────────────────────────────────────────────────────────
          3. AVAILABLE COHORTS (2x2 Grid)
         ──────────────────────────────────────────────────────────── */}
      <section id="available-cohorts" className="mt-12 sm:mt-16">
        <Container className="max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Available Cohorts
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Curated enterprise-oriented curricula designed for structured skills development.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-blue-600" />
              <span>Showing {filteredCohorts.length} of {COHORTS_DATA.length} active programmes</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCohorts.map((cohort) => {
              const isWaitlist = cohort.isWaitlist;
              return (
                <div
                  key={cohort.id}
                  className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between transition-all hover:shadow-md"
                >
                  {/* Card Header Artwork Banner */}
                  <div className={`h-28 w-full bg-gradient-to-r ${cohort.headerGradient} p-5 flex flex-col justify-between relative`}>
                    <div className="flex items-center justify-between z-10">
                      <span className="font-mono text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
                        {cohort.track}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs border border-white/20">
                        {cohort.pace}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-white z-10">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold text-slate-200">
                        <cohort.icon className="h-4 w-4 text-cyan-400" />
                        <span>{cohort.title}</span>
                      </div>
                    </div>

                    {/* Subtle grid pattern background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      {/* Status Badges Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            cohort.status === "open"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : cohort.status === "closing"
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : "bg-slate-100 text-slate-700 border border-slate-200"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              cohort.status === "open"
                                ? "bg-emerald-500"
                                : cohort.status === "closing"
                                ? "bg-amber-500"
                                : "bg-slate-400"
                            }`}
                          />
                          {cohort.statusText}
                        </span>

                        <span className="font-mono text-[11px] text-slate-400">
                          {cohort.seatsInfo}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-slate-950 mb-3">
                        {cohort.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-mono">
                        {cohort.description}
                      </p>
                    </div>

                    {/* Specifications Grid */}
                    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase">Duration</span>
                        <span className="font-semibold text-slate-800">{cohort.duration}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase">Format</span>
                        <span className="font-semibold text-slate-800">{cohort.format}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase">Tuition</span>
                        <span className="font-semibold text-slate-800">{cohort.tuition}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Button
                        variant="outline"
                        asChild
                        className="flex-1 text-xs border-slate-200 hover:bg-slate-50 font-semibold"
                      >
                        <Link href={`/training/programmes/${cohort.slug}`}>
                          View Programme
                        </Link>
                      </Button>

                      {isWaitlist ? (
                        <Button
                          onClick={() => handleApplyClick(cohort.id)}
                          className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm"
                        >
                          <Lock className="h-3.5 w-3.5 mr-1.5" />
                          Join the Waitlist
                        </Button>
                      ) : (
                        <Button
                          onClick={() => handleApplyClick(cohort.id)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm"
                        >
                          {cohort.buttonText}
                          <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          4. "HOW TO APPLY" 3-STEP ADMISSIONS WORKFLOW
         ──────────────────────────────────────────────────────────── */}
      <section aria-labelledby="admissions-workflow-heading" className="mt-20 sm:mt-24">
        <Container className="max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
              Admissions Workflow
            </span>
            <h2 id="admissions-workflow-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              How to apply
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              A transparent three-phase process from prospective candidate to enrolled cohort candidate:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-600 text-white font-mono font-bold text-sm">
                  01
                </span>
                <Badge variant="outline" className="border-blue-200 text-blue-700 text-[10px] uppercase font-mono">
                  INTAKE STAGE
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-slate-950">
                1. Apply
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Submit your candidate application form during the active enrollment window with your background details and motivation statement.
              </p>
              <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-400">
                No public sign-up required • Direct application review
              </div>
            </div>

            {/* Step 2 */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-white font-mono font-bold text-sm">
                  02
                </span>
                <Badge variant="outline" className="border-indigo-200 text-indigo-700 text-[10px] uppercase font-mono">
                  REVIEW STAGE
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-slate-950">
                2. Admission decision
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Admissions committee evaluates application materials against prerequisite expectations. Decisions are communicated directly via email.
              </p>
              <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-400">
                Notification window: [PENDING: timeline]
              </div>
            </div>

            {/* Step 3 */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-cyan-700 text-white font-mono font-bold text-sm">
                  03
                </span>
                <Badge variant="outline" className="border-cyan-200 text-cyan-800 text-[10px] uppercase font-mono">
                  ENROLLMENT STAGE
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-slate-950">
                3. Pay by bank transfer and get enrolled
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Admitted applicants settle tuition fees directly via designated institutional bank transfer and receive cohort onboarding access.
              </p>
              <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-400">
                Institutional transfers • Bank details [PENDING]
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          5. FREQUENTLY ASKED QUESTIONS
         ──────────────────────────────────────────────────────────── */}
      <section aria-labelledby="programmes-faq-heading" className="mt-20 sm:mt-24">
        <Container className="max-w-4xl">
          <div className="text-center mb-10">
            <h2 id="programmes-faq-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Key information regarding programme format, attendance, and requirements:
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-slate-950"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180 text-blue-600" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          6. BOTTOM ACCELERATE CTA BANNER
         ──────────────────────────────────────────────────────────── */}
      <section className="mt-20 sm:mt-24">
        <Container className="max-w-5xl">
          <div className="rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50/80 via-white to-blue-50/50 p-8 sm:p-12 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                INTAKE 2027
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Ready to accelerate your technical capability?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Discover structured curriculum tracks engineered for career growth and organizational impact.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline" asChild className="text-xs border-slate-300 hover:bg-white">
                <Link href="/contact">
                  Speak to Admissions
                </Link>
              </Button>
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm">
                <Link href="/training/apply">
                  Apply now
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Application Modal */}
      <TrainingApplyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProgramme={selectedProgramme}
      />
    </div>
  );
}
