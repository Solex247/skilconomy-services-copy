"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  ChevronDown,
  ArrowUp,
  Mail,
  ArrowRight,
  Shield,
  FileText,
  Clock,
  HelpCircle,
} from "lucide-react";

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bulletPoints?: string[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface LegalPageTemplateProps {
  title: string;
  badgeLabel?: string;
  lastUpdated?: string;
  noticeText?: string;
  showReviewNotice?: boolean;
  introDescription?: string;
  sections: LegalSection[];
  supportEmail?: string;
}

export function LegalPageTemplate({
  title,
  badgeLabel = "Legal & Governance",
  lastUpdated = "[PENDING: Date]",
  noticeText = "[PENDING: legal review required before publishing]",
  showReviewNotice = true,
  introDescription = "This official document outlines the terms, governance, and operational standards applicable to users and enterprise clients across the Skilconomy platform.",
  sections,
  supportEmail = "[PENDING: support@skilconomy.com]",
}: LegalPageTemplateProps) {
  const [activeSection, setActiveSection] = React.useState<string>(sections[0]?.id || "");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Scroll spy to highlight active section in sticky TOC
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          1. LEGAL REVIEW NOTICE BAR (Removable / Configurable)
         ──────────────────────────────────────────────────────────── */}
      {showReviewNotice && (
        <aside
          aria-label="Legal Review Status"
          className="w-full border-b border-amber-200 bg-amber-50/90 px-4 py-2 text-center text-xs font-semibold text-amber-900 backdrop-blur-sm"
        >
          <Container className="flex items-center justify-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
            <span>{noticeText}</span>
            <span className="hidden sm:inline text-amber-600/70">• Internal Draft</span>
          </Container>
        </aside>
      )}

      {/* ────────────────────────────────────────────────────────────
          2. PAGE HEADER
         ──────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-200/80 bg-white pt-10 pb-10 sm:pt-14 sm:pb-12">
        <Container className="max-w-7xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-slate-400">Legal</li>
              <li>/</li>
              <li className="font-semibold text-slate-800" aria-current="page">
                {title}
              </li>
            </ol>
          </nav>

          {/* Badge & Title */}
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-bold text-blue-700">
              <Shield className="h-3 w-3" />
              {badgeLabel}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Clock className="h-3.5 w-3.5" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            {title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            {introDescription}
          </p>
        </Container>
      </header>

      {/* ────────────────────────────────────────────────────────────
          3. MAIN LAYOUT: STICKY TOC + 720px CONTENT COLUMN
         ──────────────────────────────────────────────────────────── */}
      <Container className="mt-10 sm:mt-12 max-w-7xl">
        {/* Mobile Collapsible "On this page" TOC */}
        <div className="lg:hidden mb-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex w-full items-center justify-between text-left text-sm font-bold text-slate-900"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <span>On this page ({sections.length} sections)</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 text-slate-500 transition-transform ${
                  mobileMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileMenuOpen && (
              <nav aria-label="Table of contents" className="mt-4 border-t border-slate-100 pt-3">
                <ul className="space-y-2">
                  {sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          activeSection === sec.id
                            ? "bg-blue-50 font-bold text-blue-700"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span className="text-slate-400 mr-2">{sec.number}.</span>
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Desktop Sticky Sidebar (Left Column) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28 self-start">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 pb-3 border-b border-slate-100">
                <FileText className="h-3.5 w-3.5 text-blue-600" />
                <span>Table of Contents</span>
              </div>

              <nav aria-label="Table of contents">
                <ul className="space-y-1">
                  {sections.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className={`group flex items-start gap-2.5 rounded-xl px-3 py-2 text-xs transition-all ${
                            isActive
                              ? "bg-blue-50/90 font-bold text-blue-800 border-l-2 border-blue-600"
                              : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                          }`}
                        >
                          <span
                            className={`shrink-0 font-mono text-[11px] ${
                              isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                            }`}
                          >
                            {sec.number}.
                          </span>
                          <span className="leading-snug">{sec.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
                <span>Draft Policy</span>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                >
                  <ArrowUp className="h-3 w-3" />
                  <span>Top</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Right Column: Content Column (~720px wide) */}
          <main className="lg:col-span-8 max-w-[720px] w-full">
            <div className="space-y-12">
              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 rounded-2xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-sm"
                >
                  {/* Section Title */}
                  <div className="flex items-baseline gap-3 pb-4 border-b border-slate-100 mb-5">
                    <span className="font-mono text-sm font-bold text-blue-600">
                      {sec.number}.
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                      {sec.title}
                    </h2>
                  </div>

                  {/* Paragraphs */}
                  <div className="space-y-4 text-sm leading-relaxed text-slate-700">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {/* Bullet points if present */}
                  {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                    <div className="mt-5 rounded-xl bg-slate-50/80 p-5 border border-slate-100">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                        Specific provisions &amp; criteria [PENDING]
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                        {sec.bulletPoints.map((item, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Table if present */}
                  {sec.table && (
                    <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
                      <div className="bg-slate-100/80 px-4 py-2.5 text-xs font-semibold text-slate-700 border-b border-slate-200">
                        {sec.table.caption}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead className="bg-slate-50 border-b border-slate-200 text-slate-800 font-bold">
                            <tr>
                              {sec.table.headers.map((th, thIdx) => (
                                <th key={thIdx} className="px-4 py-3">
                                  {th}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-slate-600">
                            {sec.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}
                              >
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-4 py-3 align-top font-mono text-xs">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </article>
              ))}

              {/* ────────────────────────────────────────────────────────────
                  4. "QUESTIONS?" CARD & CONTACT BUTTON + BACK TO TOP
                 ──────────────────────────────────────────────────────────── */}
              <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/50 p-7 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider">
                      <HelpCircle className="h-4 w-4" />
                      <span>Questions?</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-950">
                      Need clarification on this policy?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                      Reach out to our governance and legal coordination team at{" "}
                      <span className="font-mono text-blue-700 font-semibold">
                        {supportEmail}
                      </span>{" "}
                      or submit an inquiry.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-sm">
                      <Link href="/contact">
                        Contact Us
                        <ArrowRight className="h-4 w-4 ml-1.5" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={scrollToTop}
                      className="border-slate-300 text-slate-700 hover:bg-white"
                    >
                      <ArrowUp className="h-4 w-4 mr-1.5" />
                      Back to Top
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </Container>
    </div>
  );
}
