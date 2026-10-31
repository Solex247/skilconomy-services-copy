"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          1. ARTICLE HEADER & BREADCRUMBS
         ──────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-200/80 bg-white pt-10 pb-12 sm:pt-14 sm:pb-14">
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
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
              Technology
            </span>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl leading-[1.15]">
            [PENDING: article title]
          </h1>

          {/* Author & Meta Row */}
          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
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
                  <span>5 min read</span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="text-xs border-slate-200 hover:bg-slate-50 gap-1.5"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied</span>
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
          2. ARTICLE BODY WITH ARCHITECTURE DIAGRAM
         ──────────────────────────────────────────────────────────── */}
      <main className="mt-10 sm:mt-12">
        <Container className="max-w-4xl">
          {/* FEATURED SCHEMATIC / ARCHITECTURE DIAGRAM CARD */}
          <figure className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm mb-12 overflow-hidden">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 relative">
              {/* Diagram Header Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-800">
                  <Cpu className="h-4 w-4 text-blue-600" />
                  <span>Skilconomy Enterprise Architecture Stack [Light Mode]</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>KERNEL: ACTIVE</span>
                </div>
              </div>

              {/* 3 Domain Clusters Diagram */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Cluster 1: Ingestion */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center space-y-2 shadow-xs">
                  <div className="text-[10px] font-mono font-bold uppercase text-slate-400">DOMAIN 01</div>
                  <h4 className="text-xs font-bold text-slate-900">Ingestion Services</h4>
                  <div className="py-2 px-3 rounded-full-lg bg-blue-50/70 border border-blue-100 text-[11px] font-mono text-blue-800">
                    Telemetry Stream &amp; API Mesh
                  </div>
                  <p className="text-[10px] text-slate-500 leading-tight">
                    Adaptive ingress buffers with sub-millisecond edge parsing.
                  </p>
                </div>

                {/* Cluster 2: Arbitration */}
                <div className="rounded-xl border-2 border-blue-600 bg-blue-50/50 p-4 text-center space-y-2 shadow-xs">
                  <div className="text-[10px] font-mono font-bold uppercase text-blue-600">DOMAIN 02 (CORE)</div>
                  <h4 className="text-xs font-bold text-blue-950">Arbitration Kernel</h4>
                  <div className="py-2 px-3 rounded-full-lg bg-white border border-blue-200 text-[11px] font-mono text-blue-900 font-bold">
                    Deterministic State Engine
                  </div>
                  <p className="text-[10px] text-slate-600 leading-tight">
                    Idempotent transaction logic and zero-loss dispatch queue.
                  </p>
                </div>

                {/* Cluster 3: Data Services */}
                <div className="rounded-xl border border-slate-200 bg-white p-4 text-center space-y-2 shadow-xs">
                  <div className="text-[10px] font-mono font-bold uppercase text-slate-400">DOMAIN 03</div>
                  <h4 className="text-xs font-bold text-slate-900">Data Services</h4>
                  <div className="py-2 px-3 rounded-full-lg bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-800">
                    PostgreSQL &amp; Event Sink
                  </div>
                  <p className="text-[10px] text-slate-500 leading-tight">
                    Cryptographic audit trails and synchronized client storage.
                  </p>
                </div>
              </div>

              {/* Data Flow Indicator */}
              <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Workflow className="h-3 w-3 text-blue-600" />
                  Unified Telemetry Pipeline Loop
                </span>
                <span>LATENCY: &lt; 4.2ms</span>
              </div>
            </div>

            {/* Caption */}
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-mono">
              <span>Figure 1.0 — Conceptual runtime architecture for modular enterprise systems.</span>
              <span className="font-semibold text-slate-700">OBSERVATION REVISION: V1.04</span>
            </figcaption>
          </figure>

          {/* ARTICLE PROSE CONTENT */}
          <article className="prose prose-slate max-w-none space-y-8 text-sm sm:text-base leading-relaxed text-slate-700">
            {/* Lead paragraph */}
            <p className="text-base sm:text-lg leading-relaxed text-slate-800 font-medium">
              Modern enterprise platforms frequently confront execution friction not from deficient raw throughput, but from systemic misalignments embedded deep within orchestration pathways. When organizations expand capabilities without rigorous architectural coherence, proceeding scaling compound existing operational demands.
            </p>

            {/* Section 1 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 pt-4">
                Deconstructing Systemic Bottlenecks in Modern Workflows
              </h2>
              <p>
                At state topology begins with modern distributed systems, it is tempting to focus purely on service interfaces and representational transitions. In practice, however, systemic fragility emerges from unmonitored logging paradigms and improperly isolated dependent services, rather than neglecting the holistic boundary constraints under continuous workload stresses.
              </p>
              <p>
                Establishing verifiable resilience requires decoupling routine transactions execution from structural business rules. To sustain reliable performance at scale, modern enterprise systems prioritize three fundamental architectural primitives:
              </p>

              {/* 3 Primitives with Custom Icons */}
              <div className="space-y-3.5 my-6">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 font-bold text-xs">
                    01
                  </div>
                  <div>
                    <strong className="block text-slate-950 font-bold text-sm">
                      Structural modularity:
                    </strong>
                    <span className="text-xs sm:text-sm text-slate-600">
                      Separating ingestion loops from transactional domains to ensure edge peaks never throttle state reconciliation.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 font-bold text-xs">
                    02
                  </div>
                  <div>
                    <strong className="block text-slate-950 font-bold text-sm">
                      Deterministic state machines:
                    </strong>
                    <span className="text-xs sm:text-sm text-slate-600">
                      Guaranteeing idempotency across distributed networks and preventing cascading re-execution loops.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 font-bold text-xs">
                    03
                  </div>
                  <div>
                    <strong className="block text-slate-950 font-bold text-sm">
                      Continuous validation harness:
                    </strong>
                    <span className="text-xs sm:text-sm text-slate-600">
                      Ensuring zero-drift compliance with enterprise policies and automated anomaly isolation.
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* PULL QUOTE CALLOUT BOX */}
            <div className="my-10 rounded-3xl border-l-4 border-blue-600 bg-linear-to-r from-blue-50/70 via-blue-50/40 to-transparent p-7 sm:p-9 shadow-xs">
              <blockquote className="text-base sm:text-lg font-bold italic text-slate-900 leading-relaxed">
                &ldquo;Systemic capability is not simply the accumulation of software tools, but the deliberate alignment of verifiable architectures and disciplined engineering craft.&rdquo;
              </blockquote>
              <cite className="mt-3 block text-xs font-semibold text-blue-700 not-italic uppercase tracking-wider">
                — Enterprise Architecture Case Sheet, Skilconomy Framework
              </cite>
            </div>

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 pt-2">
                Frameworks for Sustainable Execution
              </h2>
              <p>
                Transitioning toward high-reliability operation demands that engineering teams move from reactive patch deployments to localized isolating refinement. Systems must be engineered such that catastrophic faults are transformed into a grace of dip in graded states, preserving foundations system integrity even under extreme demand spikes.
              </p>
              <p>
                By implementing unified observation conduits alongside modular delivery kernels, performance architects empower organizations to accelerate capability delivery while simultaneously minimizing long-term structural entropy.
              </p>
            </section>

            {/* BOTTOM ARTICLE ACTIONS */}
            <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 not-prose">
              <Button variant="outline" asChild className="text-xs border-slate-200 hover:bg-slate-50">
                <Link href="/insights">
                  <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
                  Back to all insights
                </Link>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyLink}
                className="text-xs border-slate-200 hover:bg-slate-50 gap-1.5"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-600" />
                    <span>Copy Link</span>
                  </>
                )}
              </Button>
            </div>
          </article>
        </Container>
      </main>

      {/* ────────────────────────────────────────────────────────────
          3. "MORE INSIGHTS" SECTION (3 Cards)
         ──────────────────────────────────────────────────────────── */}
      <section aria-labelledby="more-insights-heading" className="mt-20 sm:mt-24">
        <Container className="max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 id="more-insights-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                More insights
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Continue exploring research and technical analysis.
              </p>
            </div>
            <Link
              href="/insights"
              className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              View complete archive
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Systems */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between transition-all hover:shadow-md">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                    Systems
                  </span>
                  <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200">
                    Sample
                  </Badge>
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">
                  [PENDING: article title]
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  An architecture framework for evaluating structured governance protocols and adaptive workflows.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Elena Martinez</span>
                <span>October 19, 2024</span>
              </div>
            </div>

            {/* Card 2: Training */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between transition-all hover:shadow-md">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[10px] font-bold text-cyan-800">
                    Training
                  </span>
                  <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200">
                    Sample
                  </Badge>
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">
                  [PENDING: article title]
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  Methodologies for systematically leveling software engineering squads across advanced systems.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Bamidele Adeleke</span>
                <span>October 15, 2024</span>
              </div>
            </div>

            {/* Card 3: Labs */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between transition-all hover:shadow-md">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[10px] font-bold text-purple-700">
                    Labs
                  </span>
                  <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200">
                    Sample
                  </Badge>
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">
                  [PENDING: article title]
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  Experimental findings on micro-service throughput thresholds when orchestrated under zero-trust.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-slate-800">Aria Vance</span>
                <span>October 10, 2024</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          4. ENTERPRISE ADVISORY CTA BANNER
         ──────────────────────────────────────────────────────────── */}
      <section aria-labelledby="insights-cta-heading" className="mt-20">
        <Container className="max-w-4xl">
          <div className="rounded-3xl border border-blue-100 bg-linear-to-r from-blue-50/70 via-white to-blue-50/60 p-8 sm:p-12 text-center shadow-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 mb-4">
              <Sparkles className="h-3 w-3" />
              Enterprise Advisory
            </span>

            <h2 id="insights-cta-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950 max-w-xl mx-auto">
              Have a question about your business?
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Our engineering squads and enterprise advisors work closely with forward-looking organizations to solve complex digital challenges.
            </p>

            <div className="mt-6">
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 shadow-sm">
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
