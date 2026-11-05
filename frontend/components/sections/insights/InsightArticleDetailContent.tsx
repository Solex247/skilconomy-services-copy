"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Share2,
  Copy,
  Check,
  Clock,
  Calendar,
  ArrowRight,
  Cpu,
  Workflow,
  Sparkles,
  Database,
  Network,
  Terminal,
} from "lucide-react";

interface InsightArticleDetailContentProps {
  slug?: string;
}

export default function InsightArticleDetailContent({
  slug = "deconstructing-systemic-bottlenecks",
}: InsightArticleDetailContentProps) {
  void slug;
  const [copiedLink, setCopiedLink] = React.useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          PAGE BACKGROUND AMBIENT GLOW
         ──────────────────────────────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-48 h-[650px] w-[500px] rounded-full bg-sky-400/15 blur-[140px]" />
        <div className="absolute top-1/4 -right-48 h-[650px] w-[500px] rounded-full bg-blue-500/15 blur-[140px]" />
      </div>

      {/* ────────────────────────────────────────────────────────────
          1. ARTICLE HEADER & BREADCRUMBS
         ──────────────────────────────────────────────────────────── */}
      <header className="pt-10 sm:pt-14 relative z-10">
        <Container className="max-w-4xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/insights" className="hover:text-blue-600 transition-colors">
                  Insights
                </Link>
              </li>
              <li>/</li>
              <li className="text-slate-400">Technology</li>
              <li>/</li>
              <li className="font-semibold text-slate-800" aria-current="page">
                [PENDING: article title]
              </li>
            </ol>
          </nav>

          {/* Category Badge */}
          <div className="mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              Technology
            </span>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl leading-[1.15]">
            [PENDING: article title]
          </h1>

          {/* Author & Meta Row */}
          <div className="mt-6 pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-tr from-blue-700 to-indigo-600 text-white font-bold text-sm shadow-sm ring-2 ring-white">
                MC
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900">
                  <span>Marcus Chen</span>
                  <span className="font-normal text-slate-500">
                    , Principal Architect [sample]
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>October 23, 2024</span>
                  <span>•</span>
                  <Clock className="h-3.5 w-3.5" />
                  <span>Est. 6 min read</span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="text-xs border-slate-200 bg-white hover:bg-slate-50 gap-1.5 rounded-full px-4 shadow-2xs"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-slate-500" />
                  <span>Share Article</span>
                </>
              )}
            </Button>
          </div>
        </Container>
      </header>

      {/* ────────────────────────────────────────────────────────────
          2. ARTICLE BODY WITH DETAILED ARCHITECTURE SCHEMATIC
         ──────────────────────────────────────────────────────────── */}
      <main className="mt-8 sm:mt-10 relative z-10">
        <Container className="max-w-4xl">
          {/* FEATURED SCHEMATIC / ARCHITECTURE DIAGRAM CARD (MATCHING FIGURE 1.0) */}
          <figure className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-6 shadow-xs mb-12 overflow-hidden">
            <div className="rounded-2xl border border-slate-200/90 bg-[#FAFBFD] p-5 sm:p-7 relative overflow-hidden">
              {/* Diagram Header Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/90 mb-6">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <div className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600 text-white font-mono text-[10px]">
                    S
                  </div>
                  <span className="font-semibold tracking-tight">Skilconomy</span>
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  Single Article Page (Light mode)
                </div>
              </div>

              {/* ARCHITECTURE SYSTEM SCHEMATIC NODES */}
              <div className="space-y-4">
                {/* Layer 1: Ingestion & API Edge */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="md:col-span-3 rounded-xl border border-slate-200 bg-white p-3 text-center shadow-2xs">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      CLIENT INGRESS
                    </span>
                    <span className="text-xs font-bold text-slate-800 block">
                      Client Apps &amp; SDKs
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">
                      HTTP/3 • gRPC • WebSockets
                    </span>
                  </div>

                  <div className="hidden md:flex md:col-span-1 justify-center text-slate-300 font-mono text-xs">
                    →
                  </div>

                  <div className="md:col-span-4 rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-center shadow-2xs">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-blue-600 block mb-1">
                      EDGE GATEWAY &amp; AUTH
                    </span>
                    <span className="text-xs font-bold text-blue-950 block">
                      Telemetry &amp; Ingestion Mesh
                    </span>
                    <span className="text-[10px] text-slate-600 font-mono mt-0.5 block">
                      Rate Limiter • Sub-ms Buffers
                    </span>
                  </div>

                  <div className="hidden md:flex md:col-span-1 justify-center text-slate-300 font-mono text-xs">
                    →
                  </div>

                  <div className="md:col-span-3 rounded-xl border border-slate-200 bg-white p-3 text-center shadow-2xs">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      EVENT DISPATCH
                    </span>
                    <span className="text-xs font-bold text-slate-800 block">
                      Stateless Event Loop
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">
                      Contract Verification
                    </span>
                  </div>
                </div>

                {/* Layer 2: Core Deterministic Kernel (Highlighted) */}
                <div className="rounded-2xl border-2 border-blue-600 bg-linear-to-r from-blue-50/80 via-white to-blue-50/60 p-5 shadow-xs relative">
                  <div className="flex flex-wrap items-center justify-between pb-3 border-b border-blue-100 gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                      <span className="font-mono text-xs font-bold text-blue-950">
                        ARBITRATION KERNEL // DETERMINISTIC STATE ENGINE
                      </span>
                    </div>
                    <span className="rounded-full bg-blue-600 text-white text-[10px] font-mono font-semibold px-2.5 py-0.5">
                      IDEMPOTENT LOOP : OPTIMAL
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl border border-blue-200/80 bg-white p-3 text-center">
                      <div className="text-[9px] font-mono text-blue-600 font-bold uppercase mb-1">
                        STATE ENGINE
                      </div>
                      <div className="text-xs font-bold text-slate-900">
                        Zero-Loss Dispatch
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        Guaranteed Delivery
                      </div>
                    </div>

                    <div className="rounded-xl border border-blue-200/80 bg-white p-3 text-center">
                      <div className="text-[9px] font-mono text-blue-600 font-bold uppercase mb-1">
                        EXECUTION PIPELINE
                      </div>
                      <div className="text-xs font-bold text-slate-900">
                        Micro-Service Mesh
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        Stateless Contract
                      </div>
                    </div>

                    <div className="rounded-xl border border-blue-200/80 bg-white p-3 text-center">
                      <div className="text-[9px] font-mono text-blue-600 font-bold uppercase mb-1">
                        AUDIT &amp; VALIDATION
                      </div>
                      <div className="text-xs font-bold text-slate-900">
                        Continuous Harness
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        Zero-Drift Compliance
                      </div>
                    </div>
                  </div>
                </div>

                {/* Layer 3: Persistence, Storage & Observability */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center gap-3">
                      <Database className="h-4 w-4 text-slate-600 shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">
                          PERSISTENCE LAYER
                        </span>
                        <span className="text-xs font-bold text-slate-800">
                          PostgreSQL &amp; Event Sink
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-600 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      SYNCED
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center gap-3">
                      <Workflow className="h-4 w-4 text-blue-600 shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block">
                          TELEMETRY BUS
                        </span>
                        <span className="text-xs font-bold text-slate-800">
                          Real-time System Observability
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-blue-600 font-semibold bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                      &lt; 3.8ms
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Caption Row */}
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-mono px-1">
              <span>Figure 1.0 — Conceptual runtime architecture for modular enterprise platforms.</span>
              <span className="font-semibold text-slate-700">OBSERVATION REVISION: V1.04</span>
            </figcaption>
          </figure>

          {/* ARTICLE PROSE CONTENT */}
          <article className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-700">
            {/* Lead paragraph */}
            <p className="text-base sm:text-lg leading-relaxed text-slate-800 font-medium">
              Modern enterprise platforms frequently confront execution friction not from deficient raw throughput, but from systemic misalignments embedded deep within orchestration pathways. When organizations expand capabilities without rigorous architectural coherence, preventability compounds across operational domains.
            </p>

            {/* Section 1 */}
            <section className="space-y-4 pt-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                Deconstructing Systemic Bottlenecks in Modern Workflows
              </h2>
              <p>
                At data topology governance must be situated, it is tempting to focus purely on service interfaces and representational transitions. In practice, however, systemic fragility emerges from unmonitored logging paradigms and improperly isolated dependent services, rather than respecting the holistic boundary constraints under continuous workload stresses.
              </p>
              <p>
                Establishing verifiable resilience requires decoupling routine transactions execution from structural business rules. To sustain reliable performance at scale, modern enterprise systems prioritize three fundamental architectural primitives:
              </p>

              {/* 3 Primitives with Custom Numbered Indicators */}
              <div className="space-y-3.5 my-6">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs">
                    01
                  </div>
                  <div>
                    <strong className="block text-slate-950 font-bold text-sm">
                      Structural abstraction layers:
                    </strong>
                    <span className="text-xs sm:text-sm text-slate-600">
                      Separating data streaming from transaction domains to guarantee high concurrency without state corruption.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold text-xs">
                    02
                  </div>
                  <div>
                    <strong className="block text-slate-950 font-bold text-sm">
                      Deterministic state machines:
                    </strong>
                    <span className="text-xs sm:text-sm text-slate-600">
                      Guaranteeing idempotency across distributed networks and eliminating duplicate message processing.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-800 font-bold text-xs">
                    03
                  </div>
                  <div>
                    <strong className="block text-slate-950 font-bold text-sm">
                      Continuous validation harness:
                    </strong>
                    <span className="text-xs sm:text-sm text-slate-600">
                      Ensuring zero-drift compliance with enterprise policies through automated telemetry probes.
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* PULL QUOTE CALLOUT BOX (MATCHING REFERENCE EXACTLY) */}
            <div className="my-10 rounded-3xl border-l-4 border-blue-600 bg-linear-to-r from-blue-50/70 via-blue-50/40 to-transparent p-7 sm:p-9 shadow-xs">
              <blockquote className="text-base sm:text-lg font-bold italic text-slate-900 leading-relaxed">
                &ldquo;Systemic capability is not simply the accumulation of software tools, but the deliberate alignment of verifiable architecture and disciplined engineering craft.&rdquo;
              </blockquote>
              <cite className="mt-3 block text-xs font-semibold text-blue-700 not-italic uppercase tracking-wider font-mono">
                — Enterprise Architecture Governance Guild, Skilconomy Research
              </cite>
            </div>

            {/* Section 2 */}
            <section className="space-y-4 pt-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                Frameworks for Sustainable Execution
              </h2>
              <p>
                Transitioning toward high-reliability operations demands that engineering teams move from reactive patch deployment to localized architectural refinement. Systems must be engineered such that catastrophic faults are transformed into a graceful dip in graded states, preserving foundations system integrity even under extreme demand spikes.
              </p>
              <p>
                By implementing unified observation conduits alongside modular delivery kernels, performance architects empower organizations to accelerate capability delivery while simultaneously minimizing long-term structural entropy.
              </p>
            </section>

            {/* BOTTOM ARTICLE ACTIONS */}
            <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <Button variant="outline" asChild className="text-xs border-slate-200 bg-white hover:bg-slate-50 rounded-full px-5">
                <Link href="/insights">
                  <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
                  Back to all insights
                </Link>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyLink}
                className="text-xs border-slate-200 bg-white hover:bg-slate-50 gap-1.5 rounded-full px-4"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-600" />
                    <span>Copy link</span>
                  </>
                )}
              </Button>
            </div>
          </article>
        </Container>
      </main>

      {/* ────────────────────────────────────────────────────────────
          3. "MORE INSIGHTS" SECTION (3 Cards Grid)
         ──────────────────────────────────────────────────────────── */}
      <section aria-labelledby="more-insights-heading" className="mt-20 sm:mt-24 relative z-10">
        <Container className="max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 id="more-insights-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                More insights
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Curated perspective on enterprise-scale software systems
              </p>
            </div>
            <Link
              href="/insights"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 hover:underline"
            >
              View complete archive
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Systems */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between transition-all hover:shadow-md">
              <div>
                {/* SVG Visual Thumbnail: Architecture Schematic */}
                <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-blue-950 p-4 flex flex-col justify-between mb-5 border border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
                      <Terminal className="h-3 w-3 text-sky-400" />
                      <span>SCHEMATIC // V1.0</span>
                    </div>
                    <span className="rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2 py-0.5 text-[10px] font-bold">
                      Systems
                    </span>
                  </div>

                  <div className="space-y-1.5 font-mono text-[9px] text-slate-400">
                    <div className="flex items-center justify-between bg-white/5 p-1.5 rounded-lg border border-white/10">
                      <span>Telemetry.Ingest()</span>
                      <span className="text-emerald-400">PASS</span>
                    </div>
                    <div className="flex items-center justify-between bg-white/5 p-1.5 rounded-lg border border-white/10">
                      <span>Kernel.Arbitrate()</span>
                      <span className="text-sky-400">SYNC</span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-slate-400">By Sophia Taylor</span>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500">By Sophia Taylor</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    Sample
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-950 mb-2">
                  [PENDING: article title]
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  An architectural framework detailing distributed governance protocols across enterprise workflows...
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Elena Martinez</span>
                <span>Oct 24, 2024</span>
              </div>
            </div>

            {/* Card 2: Training */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between transition-all hover:shadow-md">
              <div>
                {/* SVG Visual Thumbnail: Boardroom / Executive Team */}
                <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-linear-to-br from-blue-950 via-indigo-900 to-slate-900 p-4 flex flex-col justify-between mb-5 border border-indigo-900/60">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
                      <Network className="h-3 w-3 text-cyan-400" />
                      <span>TEAM OBSIDIAN</span>
                    </div>
                    <span className="rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 px-2 py-0.5 text-[10px] font-bold">
                      Training
                    </span>
                  </div>

                  <div className="space-y-1.5 font-mono text-[9px] text-slate-400">
                    <div className="bg-white/5 p-2 rounded-lg border border-white/10 text-center">
                      <span className="text-white font-bold text-[11px] block">ENGINEERING COHORT</span>
                      <span className="text-cyan-300 text-[9px]">Advanced Systems Execution</span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-slate-400">Executive Commentary</span>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500">Executive Commentary</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    Sample
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-950 mb-2">
                  [PENDING: article title]
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  Methodologies for systematic observability and software engineering rigor across scale-stage...
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Bamidele Adeleke</span>
                <span>Oct 20, 2024</span>
              </div>
            </div>

            {/* Card 3: Labs */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between transition-all hover:shadow-md">
              <div>
                {/* SVG Visual Thumbnail: Network Graph */}
                <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-linear-to-br from-slate-950 via-purple-950 to-blue-950 p-4 flex flex-col justify-between mb-5 border border-purple-900/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
                      <Cpu className="h-3 w-3 text-purple-400" />
                      <span>DISTRIBUTED MESH</span>
                    </div>
                    <span className="rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 px-2 py-0.5 text-[10px] font-bold">
                      Labs
                    </span>
                  </div>

                  <div className="space-y-1.5 font-mono text-[9px] text-slate-400">
                    <div className="flex items-center justify-between bg-white/5 p-1.5 rounded-lg border border-white/10">
                      <span>Throughput.Cluster()</span>
                      <span className="text-purple-300">OPTIMAL</span>
                    </div>
                    <div className="flex items-center justify-between bg-white/5 p-1.5 rounded-lg border border-white/10">
                      <span>ZeroTrust.Verify()</span>
                      <span className="text-emerald-400">TRUE</span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-slate-400">Lab Release</span>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500">Lab Release</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    Sample
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-950 mb-2">
                  [PENDING: article title]
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  Experimental findings on horizontal throughput limits within orchestrated multi-tenant environments...
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Aria Vance</span>
                <span>Oct 16, 2024</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          4. ENTERPRISE ADVISORY CTA BANNER (MATCHING REFERENCE EXACTLY)
         ──────────────────────────────────────────────────────────── */}
      <section aria-labelledby="insights-cta-heading" className="mt-20 relative z-10">
        <Container className="max-w-4xl">
          <div className="rounded-3xl border border-blue-100 bg-linear-to-r from-blue-50/70 via-white to-blue-50/60 p-8 sm:p-12 text-center shadow-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Enterprise Advisory
            </span>

            <h2 id="insights-cta-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950 max-w-xl mx-auto">
              Have a question about your business?
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Our engineering squads and enterprise advisors work closely with forward-looking organizations to solve complex digital challenges.
            </p>

            <div className="mt-6">
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 shadow-sm rounded-xl">
                <Link href="/contact">
                  Request a consultation
                  <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
