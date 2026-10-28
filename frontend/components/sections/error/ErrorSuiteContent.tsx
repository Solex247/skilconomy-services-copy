"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import {
  Home,
  Compass,
  GraduationCap,
  RefreshCw,
  WifiOff,
  Lock,
  Clock,
  ArrowRight,
  Mail,
  AlertTriangle,
} from "lucide-react";

export type ErrorScenario = "404" | "500" | "offline" | "auth_gate" | "expired";

interface ErrorSuiteContentProps {
  initialScenario?: ErrorScenario;
  onResetError?: () => void;
  showToolbar?: boolean;
}

export function ErrorSuiteContent({
  initialScenario = "404",
  onResetError,
  showToolbar = true,
}: ErrorSuiteContentProps) {
  const [scenario, setScenario] = React.useState<ErrorScenario>(initialScenario);

  return (
    <div className="min-h-[82vh] flex flex-col justify-between bg-gradient-to-b from-white via-blue-50/20 to-slate-50/60 pb-20">
      {/* ────────────────────────────────────────────────────────────
          1. QA ERROR & ACCESS RECOVERY PREVIEW SUITE TOOLBAR
         ──────────────────────────────────────────────────────────── */}
      {showToolbar && (
        <section
          aria-label="QA Error Suite Switcher"
          className="w-full border-b border-slate-200/90 bg-white/95 px-4 py-2.5 backdrop-blur-md sticky top-0 z-30 shadow-xs"
        >
          <Container className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-slate-700">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600 text-white text-[10px] font-black">
                QA
              </span>
              <span>Error &amp; Access Recovery Preview Suite:</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScenario("404")}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  scenario === "404"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                1. 404 Page Not Found
              </button>
              <button
                type="button"
                onClick={() => setScenario("500")}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  scenario === "500"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                2. 500 Server Error
              </button>
              <button
                type="button"
                onClick={() => setScenario("offline")}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  scenario === "offline"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                3. Offline Connection
              </button>
              <button
                type="button"
                onClick={() => setScenario("auth_gate")}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  scenario === "auth_gate"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                4. Protected Page (Auth Gate)
              </button>
              <button
                type="button"
                onClick={() => setScenario("expired")}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                  scenario === "expired"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                5. Link Expired
              </button>
            </div>
          </Container>
        </section>
      )}

      {/* ────────────────────────────────────────────────────────────
          2. SCENARIO CONTENT
         ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 items-center justify-center py-16 sm:py-24">
        <Container size="sm" className="max-w-2xl text-center">
          {/* SCENARIO 1: 404 PAGE NOT FOUND */}
          {scenario === "404" && (
            <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
              {/* Soft blue badge with large 404 */}
              <div className="inline-flex items-center justify-center rounded-2xl border border-blue-100 bg-blue-50/90 px-10 py-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0066FF] shadow-xs">
                404
              </div>

              <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
                Page not found
              </h1>

              <p className="mt-4 text-base font-semibold text-slate-800">
                We could not find the page you were looking for.
              </p>

              <p className="mt-1 text-sm text-slate-500 max-w-md">
                The link you clicked may be broken, or the page may have been moved or archived.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm px-5">
                  <Link href="/">
                    <Home className="h-4 w-4 mr-1.5" />
                    Go to home
                  </Link>
                </Button>
                <Button variant="outline" asChild className="border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold px-4">
                  <Link href="/services">
                    <Compass className="h-4 w-4 mr-1.5 text-blue-600" />
                    Explore Services
                  </Link>
                </Button>
                <Button variant="outline" asChild className="border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold px-4">
                  <Link href="/training/programmes">
                    <GraduationCap className="h-4 w-4 mr-1.5 text-blue-600" />
                    View Programmes
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {/* SCENARIO 2: 500 SERVER ERROR */}
          {scenario === "500" && (
            <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
              <div className="inline-flex items-center justify-center rounded-2xl border border-rose-100 bg-rose-50/90 px-10 py-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-rose-600 shadow-xs">
                500
              </div>

              <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
                Something went wrong
              </h1>

              <p className="mt-4 text-base font-semibold text-slate-800">
                This is on our side. Please try again in a moment.
              </p>

              <p className="mt-1 text-sm text-slate-500 max-w-md">
                An unexpected exception occurred while processing this request. Our engineering team has been notified.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button
                  onClick={() => {
                    if (onResetError) onResetError();
                    else window.location.reload();
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm px-5"
                >
                  <RefreshCw className="h-4 w-4 mr-1.5" />
                  Try again
                </Button>
                <Button variant="outline" asChild className="border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold px-5">
                  <Link href="/">
                    <Home className="h-4 w-4 mr-1.5" />
                    Go to home
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {/* SCENARIO 3: OFFLINE CONNECTION */}
          {scenario === "offline" && (
            <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-amber-600 shadow-xs">
                <WifiOff className="h-10 w-10" />
              </div>

              <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
                You appear to be offline
              </h1>

              <p className="mt-4 text-base font-semibold text-slate-800">
                Check your connection and try again.
              </p>

              <p className="mt-1 text-sm text-slate-500 max-w-md">
                We couldn&apos;t connect to the Skilconomy platform network. Please check your internet connectivity.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button
                  onClick={() => window.location.reload()}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm px-6"
                >
                  <RefreshCw className="h-4 w-4 mr-1.5" />
                  Try again
                </Button>
                <Button variant="outline" asChild className="border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold px-5">
                  <Link href="/">
                    <Home className="h-4 w-4 mr-1.5" />
                    Go to home
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {/* SCENARIO 4: PROTECTED PAGE (AUTH GATE) */}
          {scenario === "auth_gate" && (
            <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-700 shadow-xs">
                <Lock className="h-9 w-9" />
              </div>

              <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
                Please log in to continue
              </h1>

              <p className="mt-4 text-base font-semibold text-slate-800">
                This page requires an authenticated Skilconomy account to access.
              </p>

              <p className="mt-1 text-sm text-slate-500 max-w-md">
                Please sign in with your enterprise client or student portal credentials to view this resource.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm px-6">
                  <Link href="/login">
                    <Lock className="h-4 w-4 mr-1.5" />
                    Log in
                  </Link>
                </Button>
                <Button variant="outline" asChild className="border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold px-5">
                  <Link href="/">
                    <Home className="h-4 w-4 mr-1.5" />
                    Go to home
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {/* SCENARIO 5: LINK EXPIRED */}
          {scenario === "expired" && (
            <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-700 shadow-xs">
                <Clock className="h-10 w-10 text-slate-600" />
              </div>

              <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
                Link expired
              </h1>

              <p className="mt-4 text-base font-semibold text-slate-800">
                This link has expired or was already used.
              </p>

              <p className="mt-1 text-sm text-slate-500 max-w-md">
                Contact us and we will send a new one.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm px-6">
                  <Link href="/contact">
                    <Mail className="h-4 w-4 mr-1.5" />
                    Contact us
                  </Link>
                </Button>
                <Button variant="outline" asChild className="border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold px-5">
                  <Link href="/">
                    <Home className="h-4 w-4 mr-1.5" />
                    Go to home
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </Container>
      </div>

      <div className="text-center text-xs text-slate-400 font-mono">
        Skilconomy Platform Resilience &amp; Access Protocol
      </div>
    </div>
  );
}
