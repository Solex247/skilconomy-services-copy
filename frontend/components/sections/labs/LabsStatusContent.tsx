"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  Gamepad2,
  Bot,
  Brain,
  GitBranch,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  FlaskConical,
  Search,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { cardHoverMotion } from "@/lib/motion";
import type { LabsContent, LabsProject, LabsStatus } from "@/types/content";
import { getLabsStatusConfig } from "@/lib/api/content";

interface LabsStatusContentProps {
  content: LabsContent;
}

const STATUS_ORDER: { status: LabsStatus; phase: string; desc: string }[] = [
  {
    status: "Research",
    phase: "Phase 1: Research",
    desc: "Problem hypothesis, academic synthesis & feasibility discovery.",
  },
  {
    status: "Incubation",
    phase: "Phase 2: Incubation",
    desc: "Architecture design, foundational telemetry & infrastructure validation.",
  },
  {
    status: "Prototyping",
    phase: "Phase 3: Prototyping",
    desc: "Interactive MVP, user friction testing & rapid iterative sprints.",
  },
  {
    status: "Active",
    phase: "Phase 4: Active Deployment",
    desc: "Private beta cohorts, continuous telemetry & performance tuning.",
  },
  {
    status: "Flagship",
    phase: "Phase 5: Flagship Spin-off",
    desc: "Enterprise production grade, commercialization & institutional rollout.",
  },
];

const ICON_MAP: Record<string, React.ElementType> = {
  "sci-run": Activity,
  "game-hub": Gamepad2,
  "ai-automation": Bot,
  "human-productivity": Brain,
  "workflow-engine": GitBranch,
  skileman: Sparkles,
};

export default function LabsStatusContent({ content }: LabsStatusContentProps) {
  const [selectedStatus, setSelectedStatus] = React.useState<string>("All");
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [viewMode, setViewMode] = React.useState<"cards" | "matrix" | "empty">("cards");

  // Combine flagship and ventures for status tracking
  const allProjects: LabsProject[] = React.useMemo(() => {
    const list: LabsProject[] = [...content.ventures];
    if (content.flagship) {
      list.unshift({
        id: "flagship-skileman",
        slug: "skileman",
        title: content.flagship.title,
        tagline: content.flagship.tagline,
        category: "Flagship",
        status: content.flagship.status,
        description: content.flagship.description,
        actionText: "Read Flagship Spec",
        href: "/contact?subject=Skileman%20Flagship",
        metrics: content.flagship.metrics,
      });
    }
    return list;
  }, [content]);

  // Filtered list
  const filteredProjects = React.useMemo(() => {
    if (viewMode === "empty") return [];

    return allProjects.filter((p) => {
      const matchStatus =
        selectedStatus === "All" || p.status.toLowerCase() === selectedStatus.toLowerCase();
      const matchSearch =
        !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [allProjects, selectedStatus, searchQuery, viewMode]);

  return (
    <div className="flex-1 flex flex-col bg-[#fafafa]">
      {/* ── State Simulator Bar ── */}
      <div className="w-full bg-slate-950/95 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-30 py-2.5 px-4 text-white">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[11px] uppercase tracking-wider text-blue-400">
              Labs Status Monitor
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">Total Tracked Initiatives: {allProjects.length}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setViewMode("cards");
                if (selectedStatus === "none") setSelectedStatus("All");
              }}
              className={`px-3 py-1 rounded-full font-semibold transition-all ${
                viewMode === "cards"
                  ? "bg-[#0066FF] text-white"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              Card View
            </button>
            <button
              onClick={() => {
                setViewMode("matrix");
                if (selectedStatus === "none") setSelectedStatus("All");
              }}
              className={`px-3 py-1 rounded-full font-semibold transition-all ${
                viewMode === "matrix"
                  ? "bg-[#0066FF] text-white"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              Status Matrix
            </button>
            <button
              onClick={() => setViewMode("empty")}
              className={`px-3 py-1 rounded-full font-semibold transition-all ${
                viewMode === "empty"
                  ? "bg-amber-600 text-white"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              Simulate Empty State
            </button>
          </div>
        </div>
      </div>

      {/* ── Page Header ── */}
      <section className="bg-white border-b border-slate-200/80 py-12 sm:py-16">
        <Container className="max-w-7xl">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-5">
            <Link href="/labs" className="hover:text-[#0066FF] transition-colors">
              Labs
            </Link>
            <span>›</span>
            <span className="text-slate-900 font-semibold">Status Monitor</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/70 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-3">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>VENTURE LIFECYCLE &amp; TELEMETRY</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-950 leading-tight">
                Labs Status Registry
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                Live lifecycle tracking, operational status, and telemetry data for all internal
                products, incubations, and research tracks inside Skilconomy Labs.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/labs"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-4 py-2.5 text-xs font-semibold transition-all"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Labs Overview</span>
              </Link>
              <Link
                href="/services/consultation"
                className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md shadow-blue-500/20"
              >
                <span>Partner with Labs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* ── Lifecycle Pipeline Track ── */}
          <div className="mt-10 pt-8 border-t border-slate-100">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">
              Venture Incubation Pipeline
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {STATUS_ORDER.map((item, idx) => {
                const cfg = getLabsStatusConfig(item.status);
                const count = allProjects.filter((p) => p.status === item.status).length;
                return (
                  <div
                    key={item.status}
                    className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-slate-400">0{idx + 1}</span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase ${cfg.colorClass}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
                          {count}
                        </span>
                      </div>
                      <h3 className="text-xs font-extrabold text-slate-900 mb-1">{cfg.label}</h3>
                      <p className="text-[11px] text-slate-500 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Main Content Area ── */}
      <section className="py-10 sm:py-14">
        <Container className="max-w-7xl">
          {/* Controls: Search & Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              {["All", "Flagship", "Active", "Prototyping", "Incubation", "Research"].map((status) => {
                const isSelected = selectedStatus === status && viewMode !== "empty";
                return (
                  <button
                    key={status}
                    onClick={() => {
                      setSelectedStatus(status);
                      if (viewMode === "empty") setViewMode("cards");
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-[#0066FF] text-white shadow-xs"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-[#0066FF]"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ventures, papers, telemetry..."
                className="w-full rounded-full border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0066FF] focus:outline-none focus:ring-1 focus:ring-[#0066FF] transition-all"
              />
            </div>
          </div>

          {/* ── View Rendering ── */}
          {filteredProjects.length === 0 ? (
            /* ── Empty State ── */
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center max-w-lg mx-auto shadow-xs">
              <div className="h-14 w-14 rounded-full bg-blue-50 text-[#0066FF] flex items-center justify-center mx-auto mb-4 border border-blue-100">
                <FlaskConical className="h-7 w-7" />
              </div>
              <h3 className="text-base font-extrabold text-slate-950 mb-1">
                No matching ventures found
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-6">
                No active initiatives match the current filter or search criteria. Reset filters to
                inspect all available Labs assets.
              </p>
              <button
                onClick={() => {
                  setSelectedStatus("All");
                  setSearchQuery("");
                  setViewMode("cards");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] text-white px-5 py-2.5 text-xs font-bold hover:bg-[#0052CC] transition-colors shadow-xs"
              >
                <span>Reset Status Filters</span>
              </button>
            </div>
          ) : viewMode === "matrix" ? (
            /* ── Matrix Table View ── */
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Initiative / Title
                      </th>
                      <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Category
                      </th>
                      <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Status Level
                      </th>
                      <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Telemetry / Metrics
                      </th>
                      <th className="py-4 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Access &amp; Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProjects.map((p) => {
                      const cfg = getLabsStatusConfig(p.status);
                      return (
                        <tr key={p.id} className="hover:bg-blue-50/20 transition-colors">
                          <td className="py-4 px-5">
                            <p className="text-sm font-bold text-slate-900">{p.title}</p>
                            <p className="text-xs text-slate-500">{p.tagline}</p>
                          </td>
                          <td className="py-4 px-5">
                            <span className="text-xs font-medium text-slate-600">{p.category}</span>
                          </td>
                          <td className="py-4 px-5">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${cfg.colorClass}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
                              <span>{cfg.label}</span>
                            </span>
                          </td>
                          <td className="py-4 px-5">
                            {p.metrics && p.metrics.length > 0 ? (
                              <div className="flex flex-wrap items-center gap-2">
                                {p.metrics.map((m, i) => (
                                  <span
                                    key={i}
                                    className="inline-flex items-center gap-1 text-[11px] bg-slate-100 rounded-md px-2 py-0.5 text-slate-700 font-medium"
                                  >
                                    <span className="text-slate-400">{m.label}:</span>
                                    <span className="font-bold">{m.value}</span>
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-xs text-slate-400">Continuous intake</span>
                            )}
                          </td>
                          <td className="py-4 px-5">
                            <Link
                              href={p.href}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline"
                            >
                              <span>{p.actionText}</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* ── Cards Grid View ── */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((p) => {
                const Icon = ICON_MAP[p.slug] || ICON_MAP[p.id] || Sparkles;
                const cfg = getLabsStatusConfig(p.status);
                const isFlagship = p.category === "Flagship";
                return (
                  <motion.article
                    key={p.id}
                    whileHover={cardHoverMotion}
                    className={`flex flex-col justify-between rounded-[24px] bg-white border p-6 transition-all duration-300 shadow-xs hover:shadow-xl ${
                      isFlagship
                        ? "border-[#0066FF]/60 ring-2 ring-[#0066FF]/20"
                        : "border-slate-200/80 hover:border-blue-200"
                    }`}
                  >
                    <div>
                      {/* Top Header */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                              isFlagship
                                ? "bg-[#0066FF] text-white shadow-md shadow-blue-500/20"
                                : "bg-blue-50 text-[#0066FF] border border-blue-200/60"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              {p.category}
                            </span>
                            <h2 className="text-base font-extrabold text-slate-950 leading-tight">
                              {p.title}
                            </h2>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shrink-0 ${cfg.colorClass}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotClass}`} />
                          <span>{cfg.label}</span>
                        </span>
                      </div>

                      {/* Tagline */}
                      <p className="text-xs font-semibold text-slate-600 mb-2">{p.tagline}</p>

                      {/* Description */}
                      <p className="text-xs text-slate-500 leading-relaxed mb-5">
                        {p.description}
                      </p>

                      {/* Metrics Telemetry Box */}
                      {p.metrics && p.metrics.length > 0 && (
                        <div className="mb-5 p-3 rounded-xl bg-slate-50 border border-slate-200/60 grid grid-cols-2 gap-2">
                          {p.metrics.map((m, idx) => (
                            <div key={idx} className="flex flex-col">
                              <span className="text-[10px] uppercase font-bold text-slate-400">
                                {m.label}
                              </span>
                              <span className="text-xs font-extrabold text-slate-900">
                                {m.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Footer Link */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-slate-400">
                        Stage: <strong className="text-slate-700">{p.status}</strong>
                      </span>
                      <Link
                        href={p.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
                      >
                        <span>{p.actionText}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          {/* ── Governance & SLA Note ── */}
          <div className="mt-14 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#0066FF] flex items-center justify-center shrink-0 border border-blue-200/60">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-slate-950">
                  Are you an enterprise interested in piloting Labs initiatives?
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Select corporate partners receive early access to alpha cohorts, direct research telemetry,
                  and co-development opportunities under strict institutional NDAs.
                </p>
              </div>
            </div>
            <Link
              href="/services/consultation"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-5 py-2.5 text-xs font-bold transition-all shadow-md shadow-blue-500/20"
            >
              <span>Request Sandbox Access</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
