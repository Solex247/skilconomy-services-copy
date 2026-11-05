"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  CheckCircle2,
  Lock,
  ArrowRight,
  Shield,
  HelpCircle,
  ExternalLink,
  Sparkles,
  Layers,
  Code,
  Megaphone,
  Palette,
  Check,
} from "lucide-react";
import TrainingApplyModal from "@/components/sections/training/TrainingApplyModal";

export type ApplySimState = "mixed" | "all_open" | "fully_waitlist" | "coming_soon";

interface CohortSelectionItem {
  id: string;
  slug: string;
  track: string;
  badgeTrack: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  status: "open" | "closing" | "full" | "coming_soon";
  statusText: string;
  cohortId: string;
  seatsInfo: string;
  description: string;
  duration: string;
  format: string;
  tuition: string;
  headerGradient: string;
}

const BASE_COHORTS: CohortSelectionItem[] = [
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    track: "Track 01: STRATEGIC GROWTH",
    badgeTrack: "STRATEGIC GROWTH",
    title: "Digital Marketing",
    icon: Megaphone,
    status: "open",
    statusText: "January 2027 • Applications open",
    cohortId: "Cohort 2027.1",
    seatsInfo: "Active enrollment",
    description:
      "[PENDING: approved programme description. Comprehensive hands-on curriculum covers digital acquisition, search engine optimization, full-funnel analytics, and performance marketing infrastructure.]",
    duration: "[PENDING: 12 Weeks]",
    format: "[PENDING: Live Online + Mentorship]",
    tuition: "[PENDING: Verified Schedule]",
    headerGradient: "from-blue-900 via-slate-900 to-indigo-950",
  },
  {
    id: "branding-social-media",
    slug: "branding-and-social-media-management",
    track: "Track 02: BRAND STRATEGY",
    badgeTrack: "BRAND STRATEGY",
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
    headerGradient: "from-slate-900 via-indigo-950 to-blue-950",
  },
  {
    id: "full-stack-web-app",
    slug: "full-stack-web-and-app-development",
    track: "Track 03: ENGINEERING",
    badgeTrack: "ENGINEERING",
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
    headerGradient: "from-blue-950 via-slate-900 to-cyan-950",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    track: "Track 04: PRODUCT SYSTEMS",
    badgeTrack: "PRODUCT SYSTEMS",
    title: "UI/UX Design",
    icon: Layers,
    status: "full",
    statusText: "Cohort full • Applications closed",
    cohortId: "Cohort 2027.1",
    seatsInfo: "Waitlist active",
    description:
      "[PENDING: approved programme description. Comprehensive training in user research protocols, high-fidelity Figma component systems, interactive prototyping, and accessible design governance.]",
    duration: "[PENDING: 12 Weeks]",
    format: "[PENDING: Design Studio Practice]",
    tuition: "[PENDING: Verified Schedule]",
    headerGradient: "from-slate-950 via-slate-900 to-indigo-950",
  },
];

export default function TrainingApplyPageContent() {
  const [simState, setSimState] = React.useState<ApplySimState>("mixed");
  const [selectedCohortId, setSelectedCohortId] = React.useState<string>("digital-marketing");
  const [modalOpen, setModalOpen] = React.useState(false);

  // Compute cohort statuses according to simulation state
  const cohorts = React.useMemo(() => {
    return BASE_COHORTS.map((c) => {
      if (simState === "all_open") {
        return {
          ...c,
          status: "open" as const,
          statusText: "January 2027 • Applications open",
          seatsInfo: "Active enrollment",
        };
      }
      if (simState === "fully_waitlist") {
        return {
          ...c,
          status: "full" as const,
          statusText: "Cohort full • Applications closed",
          seatsInfo: "Waitlist active",
        };
      }
      if (simState === "coming_soon") {
        return {
          ...c,
          status: "coming_soon" as const,
          statusText: "Summer 2027 • Coming soon",
          seatsInfo: "Pre-registration",
        };
      }
      return c;
    });
  }, [simState]);

  const handleApplyClick = (cohortId: string) => {
    setSelectedCohortId(cohortId);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          1. QA FIGMA HANDOFF SPEC BAR AT TOP
         ──────────────────────────────────────────────────────────── */}
      <section
        aria-label="Figma Handoff Spec"
        className="sticky top-0 z-30 w-full border-b border-blue-200/90 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-xs"
      >
        <Container className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-slate-700">
            <span className="rounded bg-blue-100 text-blue-800 px-2 py-0.5 text-[10px] uppercase font-bold">
              FIGMA HANDOFF SPEC
            </span>
            <span className="text-slate-500">training.skilconomy.com/apply</span>
            <span className="text-slate-400">|</span>
            <span>Phase 1 MVP Selection Flow</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-500 mr-1">Simulate States:</span>
            {[
              { id: "mixed", label: "Mixed Statuses" },
              { id: "all_open", label: "All Open" },
              { id: "fully_waitlist", label: "Fully Waitlist" },
              { id: "coming_soon", label: "Coming Soon" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSimState(s.id as ApplySimState)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  simState === s.id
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
          2. PAGE HEADER
         ──────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-200/80 bg-white pt-10 pb-12 sm:pt-14 sm:pb-14">
        <Container className="max-w-4xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 mb-3">
            <Calendar className="h-3.5 w-3.5" />
            <span>JANUARY 2027 COHORT</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            Apply Now
          </h1>

          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-slate-600">
            Choose the programme that best matches your goals. Review the available options and continue to the application form.
          </p>

          {/* Disclaimer Note */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2 text-xs text-blue-900 font-medium">
            <Shield className="h-4 w-4 text-blue-600 shrink-0" />
            <span>Applying does not guarantee a place. You pay tuition only after admission verification is completed.</span>
          </div>
        </Container>
      </header>

      {/* ────────────────────────────────────────────────────────────
          3. AVAILABLE COHORTS (Selectable Cards)
         ──────────────────────────────────────────────────────────── */}
      <section className="mt-12 sm:mt-16">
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

            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-blue-600" />
              <span>Cohort 2027.1 Enrollment Schedule</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cohorts.map((cohort) => {
              const isSelected = selectedCohortId === cohort.id;
              const isFull = cohort.status === "full";
              const isComingSoon = cohort.status === "coming_soon";

              return (
                <div
                  key={cohort.id}
                  onClick={() => setSelectedCohortId(cohort.id)}
                  className={`rounded-3xl border bg-white overflow-hidden shadow-xs flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? "border-blue-600 ring-2 ring-blue-600/30 shadow-md"
                      : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  {/* Card Header Artwork Banner */}
                  <div className={`h-28 w-full bg-gradient-to-r ${cohort.headerGradient} p-5 flex flex-col justify-between relative`}>
                    <div className="flex items-center justify-between z-10">
                      <span className="font-mono text-[10px] font-bold tracking-wider text-cyan-300 uppercase">
                        {cohort.badgeTrack}
                      </span>

                      {/* Radio Selection Pill */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCohortId(cohort.id);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all ${
                          isSelected
                            ? "bg-white text-blue-700 shadow-sm"
                            : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3 w-3 stroke-[3]" />
                            <span>Selected</span>
                          </>
                        ) : (
                          <span>Select</span>
                        )}
                      </button>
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
                      {/* Status Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            cohort.status === "open"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : cohort.status === "closing"
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : cohort.status === "coming_soon"
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : "bg-slate-100 text-slate-700 border border-slate-200"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              cohort.status === "open"
                                ? "bg-emerald-500"
                                : cohort.status === "closing"
                                ? "bg-amber-500"
                                : cohort.status === "coming_soon"
                                ? "bg-blue-500"
                                : "bg-slate-400"
                            }`}
                          />
                          {cohort.statusText}
                        </span>

                        <span className="font-mono text-[11px] text-slate-400">
                          {cohort.seatsInfo}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-950 mb-3">
                        {cohort.title}
                      </h3>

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
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Link href={`/training/programmes/${cohort.slug}`}>
                          View Programme
                        </Link>
                      </Button>

                      {isFull ? (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApplyClick(cohort.id);
                          }}
                          className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-sm"
                        >
                          <Lock className="h-3.5 w-3.5 mr-1.5" />
                          Join the Waitlist
                        </Button>
                      ) : isComingSoon ? (
                        <Button
                          disabled
                          variant="outline"
                          className="flex-1 border-slate-200 text-slate-400 text-xs"
                        >
                          Coming Soon
                        </Button>
                      ) : (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApplyClick(cohort.id);
                          }}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm"
                        >
                          Apply for This Programme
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
          4. NOT SURE WHICH PROGRAMME IS RIGHT FOR YOU? CARD
         ──────────────────────────────────────────────────────────── */}
      <section className="mt-20 sm:mt-24">
        <Container className="max-w-4xl">
          <div className="rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50/80 via-white to-blue-50/50 p-8 sm:p-12 text-center shadow-sm space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 mb-2">
              <Sparkles className="h-6 w-6" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Not sure which programme is right for you?
            </h3>

            <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-600 leading-relaxed">
              Explore the programme details to compare the learning outcomes and find the right starting point.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="outline"
                asChild
                className="text-xs border-slate-300 hover:bg-white font-semibold"
              >
                <Link href="/training/programmes">
                  Explore All Programmes
                  <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>

              <Button
                asChild
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm"
              >
                <Link href="/services/consultation">
                  Request a Consultation
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
            </div>

            <p className="text-[11px] font-mono text-slate-500 pt-3">
              Our technical advisors are available to review candidate background and career readiness without obligation.
            </p>
          </div>
        </Container>
      </section>

      {/* Application Modal */}
      <TrainingApplyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProgramme={selectedCohortId}
      />
    </div>
  );
}
