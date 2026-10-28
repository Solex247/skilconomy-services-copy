"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  Lock,
  FlaskConical,
  Info,
  Layers,
  Cpu,
  Shield,
  ArrowRight,
  AlertCircle,
  Bell,
  Sparkles,
  Server,
  RefreshCw,
} from "lucide-react";

export type VentureScenario = "public" | "coming_soon" | "skeleton" | "error";

interface LabsVentureDetailContentProps {
  slug?: string;
  initialScenario?: VentureScenario;
}

export default function LabsVentureDetailContent({
  slug = "skillrun",
  initialScenario = "public",
}: LabsVentureDetailContentProps) {
  const [scenario, setScenario] = React.useState<VentureScenario>(initialScenario);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          1. QA SCENARIO SWITCHER
         ──────────────────────────────────────────────────────────── */}
      <section
        aria-label="QA Scenario Switcher"
        className="sticky top-0 z-40 w-full border-b border-blue-200/90 bg-blue-50/95 px-4 py-2.5 backdrop-blur-md shadow-xs"
      >
        <Container className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-blue-900">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600 text-white text-[10px] font-black">
              QA
            </span>
            <span>QA Scenario Switcher: Labs Venture Protocol Specification</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setScenario("public")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                scenario === "public"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-blue-100 border border-blue-200"
              }`}
            >
              1. Public Venture with Live Link (Default)
            </button>
            <button
              type="button"
              onClick={() => setScenario("coming_soon")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                scenario === "coming_soon"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-blue-100 border border-blue-200"
              }`}
            >
              2. Coming Soon Venture (Locked Details)
            </button>
            <button
              type="button"
              onClick={() => setScenario("skeleton")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                scenario === "skeleton"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-blue-100 border border-blue-200"
              }`}
            >
              3. Skeleton Loading State
            </button>
            <button
              type="button"
              onClick={() => setScenario("error")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                scenario === "error"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-rose-50 border border-slate-200"
              }`}
            >
              4. Error State
            </button>
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          SCENARIO 4: ERROR STATE
         ──────────────────────────────────────────────────────────── */}
      {scenario === "error" ? (
        <Container className="py-24 text-center max-w-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 mb-6">
            <AlertCircle className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-bold text-slate-950">Venture Protocol Offline</h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Unable to pull live telemetric state from the Labs Sandbox Registry. The requested sandbox node may be undergoing scheduled calibration.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button onClick={() => setScenario("public")} className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
              Retry Connection
            </Button>
            <Button variant="outline" asChild className="text-xs">
              <Link href="/labs">Back to Labs</Link>
            </Button>
          </div>
        </Container>
      ) : scenario === "skeleton" ? (
        /* ────────────────────────────────────────────────────────────
            SCENARIO 3: SKELETON LOADING STATE
           ──────────────────────────────────────────────────────────── */
        <Container className="max-w-6xl pt-10 sm:pt-14 space-y-8 animate-pulse">
          <div className="h-4 w-28 bg-slate-200 rounded" />
          <div className="flex items-center gap-4">
            <div className="h-10 w-48 bg-slate-200 rounded-lg" />
            <div className="h-6 w-20 bg-slate-200 rounded-full" />
          </div>
          <div className="h-5 w-64 bg-slate-200 rounded" />
          <div className="h-72 w-full rounded-3xl bg-slate-200" />
          <div className="h-48 w-full rounded-3xl bg-slate-200" />
        </Container>
      ) : (
        /* ────────────────────────────────────────────────────────────
            SCENARIOS 1 & 2: PUBLIC / COMING SOON DETAIL VIEW
           ──────────────────────────────────────────────────────────── */
        <Container className="max-w-6xl pt-8 sm:pt-12">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <li>
                <Link href="/labs" className="hover:text-blue-600 transition-colors">
                  Labs
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-slate-800" aria-current="page">
                SkillRun
              </li>
            </ol>
          </nav>

          {/* Title Header Row */}
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              SkillRun
            </h1>
            {scenario === "public" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Public
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Coming soon
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base font-mono text-slate-500 mb-8">
            [PENDING: approved tagline]
          </p>

          {/* ────────────────────────────────────────────────────────
              2. BLUEPRINT SCHEMATIC ARCHITECTURE CARD
             ──────────────────────────────────────────────────────── */}
          <section
            aria-label="Venture Core Architecture"
            className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8 shadow-xs mb-10"
          >
            {/* Blueprint Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-200/80">
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-slate-700">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                <span>SKILRUN_CORE_ENGINE // ARCHITECTURE V0.9</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold">
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
                  STATUS : COMPILED
                </span>
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-slate-600">
                  SANDBOX: LABS_ISOLATED
                </span>
              </div>
            </div>

            {/* 3 Layer Blueprint Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              {/* Layer .01 */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                    <span className="font-bold text-slate-500 uppercase tracking-wider">LAYER .01</span>
                    <Layers className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                    Telemetry Pipeline
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Input ingestion nodes with adaptive low-latency parsing buffers.
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>RATE: [SYNC]</span>
                  <span className="text-blue-600 font-semibold">BUFFER: OPTIMIZED</span>
                </div>
              </div>

              {/* Layer .02: Blueprint Kernel */}
              <div className="rounded-2xl border-2 border-blue-500/80 bg-blue-50/40 p-5 shadow-xs flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 h-10 w-10 bg-gradient-to-bl from-blue-200 to-transparent pointer-events-none" />
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-blue-600 mb-3">
                    <span className="font-bold uppercase tracking-wider">BLUEPRINT KERNEL</span>
                    <Cpu className="h-4 w-4 text-blue-600" />
                  </div>
                  <h3 className="text-sm font-bold text-blue-950 mb-1.5">
                    SkillRun Execution
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Deterministic evaluation loop &amp; state validation model.
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-blue-200/60">
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1.5">
                    <span className="text-slate-500">EFFICIENCY INDEX</span>
                    <span className="text-blue-700 font-bold">OPTIMAL</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-blue-200 overflow-hidden">
                    <div className="h-full w-[85%] bg-blue-600 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Layer .03 */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                    <span className="font-bold text-slate-500 uppercase tracking-wider">LAYER .03</span>
                    <Shield className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                    Enterprise Interface
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Stateless client hooks &amp; micro-service deployment contracts.
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>OUT: INTEGRATED</span>
                  <span className="text-emerald-600 font-semibold">CONTRACT: SEALED</span>
                </div>
              </div>
            </div>

            {/* Blueprint Footer */}
            <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
              <span className="flex items-center gap-1.5">
                <Server className="h-3.5 w-3.5 text-blue-600" />
                Node Cluster: Skilconomy Experimental Tier-1
              </span>
              <span>Confidential Prototype Blueprint</span>
            </div>
          </section>

          {/* ────────────────────────────────────────────────────────
              3. "ABOUT THIS VENTURE" CARD
             ──────────────────────────────────────────────────────── */}
          <section
            aria-labelledby="about-venture-heading"
            className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs mb-10"
          >
            <div className="flex items-center gap-2 mb-6">
              <Info className="h-5 w-5 text-blue-600" />
              <h2 id="about-venture-heading" className="text-xl font-bold text-slate-950">
                About this venture
              </h2>
            </div>

            {/* Styled Well */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 font-mono text-xs sm:text-sm text-slate-600 mb-6">
              [PENDING: approved description]
            </div>

            {/* Metadata Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  GOVERNANCE CATEGORY
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                  Precision Digital Runtime Prototype
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  VERIFICATION STATUS
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                  Labs Sandbox Registry Active
                </span>
              </div>
            </div>

            {/* Action button */}
            {scenario === "public" ? (
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 shadow-sm">
                Visit [PENDING]
                <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
              </Button>
            ) : (
              <Button disabled variant="outline" className="border-slate-200 text-slate-400 text-xs">
                <Lock className="h-3.5 w-3.5 mr-1.5" />
                Access Restricted (Coming Soon)
              </Button>
            )}
          </section>

          {/* ────────────────────────────────────────────────────────
              4. DESIGN SYSTEM SPEC: VARIANT DEMONSTRATION CARD
             ──────────────────────────────────────────────────────── */}
          <section
            aria-label="Design System Spec"
            className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs mb-14"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 mb-6">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  DESIGN SYSTEM SPEC
                </span>
                <h3 className="text-base font-bold text-slate-950 mt-0.5">
                  Variant demonstration: Coming soon status
                </h3>
              </div>
              <Badge variant="outline" className="border-slate-200 text-slate-600 text-[11px] font-mono">
                State: Pre-publication
              </Badge>
            </div>

            {/* Inner Sample Box */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">SkillRun</span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Coming soon
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Action: No external link
                </span>
              </div>

              <p className="text-xs font-mono text-slate-500">
                Tagline: [PENDING: approved tagline]
              </p>

              {/* Development Notice */}
              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-xs text-blue-900 flex items-start gap-3">
                <Bell className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">Development Notice</strong>
                  <p className="text-slate-600 mt-0.5">
                    This venture is in development. Details will be shared when approved.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ────────────────────────────────────────────────────────
              5. "OTHER VENTURES" SECTION
             ──────────────────────────────────────────────────────── */}
          <section aria-labelledby="other-ventures-heading" className="mb-16">
            <div className="mb-8">
              <h2 id="other-ventures-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                Other ventures
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Explore more active research and experimental prototypes from Skilconomy Labs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Other Venture 1: GameHub */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      Coming soon
                    </span>
                    <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200">
                      SAMPLE
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-slate-950 mb-1">
                    Skilconomy GameHub
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mb-3">
                    [PENDING: approved tagline]
                  </p>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 font-mono text-[11px] text-slate-500">
                    [PENDING: approved description]
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Lock className="h-3 w-3 text-slate-400" />
                    Details to be announced
                  </span>
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                </div>
              </div>

              {/* Other Venture 2: AI & Business Automation */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      Research
                    </span>
                    <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200">
                      SAMPLE
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-slate-950 mb-1">
                    AI and Business Automation Systems
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mb-3">
                    [PENDING: approved tagline]
                  </p>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 font-mono text-[11px] text-slate-500">
                    [PENDING: approved description]
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-blue-700 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <FlaskConical className="h-3 w-3" />
                    Exploratory Phase
                  </span>
                  <FlaskConical className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Other Venture 3: Skileman */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      Coming soon
                    </span>
                    <Badge variant="outline" className="text-[10px] text-slate-400 border-slate-200">
                      SAMPLE
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-slate-950 mb-1">
                    Skileman
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mb-3">
                    [PENDING: approved tagline]
                  </p>
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 font-mono text-[11px] text-slate-500">
                    [PENDING: approved description]
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-blue-700 font-semibold">
                  <Link href="/skileman" className="flex items-center gap-1.5 hover:underline">
                    Flagship venture
                  </Link>
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                </div>
              </div>
            </div>
          </section>

          {/* ────────────────────────────────────────────────────────
              6. ENTERPRISE PARTNERSHIPS CTA CARD
             ──────────────────────────────────────────────────────── */}
          <section
            aria-labelledby="labs-cta-heading"
            className="rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50/70 via-white to-blue-50/50 p-8 sm:p-12 shadow-sm"
          >
            <div className="max-w-2xl">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-700 mb-2">
                ENTERPRISE PARTNERSHIPS
              </span>
              <h2 id="labs-cta-heading" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950">
                Have an idea worth building?
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                Skilconomy Labs pairs strategic advisory with high-velocity engineering squads to architect, test, and ship mission-critical software solutions.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-6 shadow-sm">
                  <Link href="/contact">
                    Request a consultation
                  </Link>
                </Button>
                <span className="text-xs text-slate-500 font-mono">
                  Response within 1 business day
                </span>
              </div>
            </div>
          </section>
        </Container>
      )}
    </div>
  );
}
