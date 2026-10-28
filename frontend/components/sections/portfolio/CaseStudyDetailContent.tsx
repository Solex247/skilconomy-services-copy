"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Lock,
  Quote,
  Sparkles,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import type { CaseStudyItem } from "@/lib/data/portfolio-data";
import { getMoreCaseStudies } from "@/lib/data/portfolio-data";

interface CaseStudyDetailContentProps {
  caseStudy: CaseStudyItem;
}

export default function CaseStudyDetailContent({ caseStudy }: CaseStudyDetailContentProps) {
  const moreStudies = getMoreCaseStudies(caseStudy.slug, 3);

  // Check if verified results exist and are non-empty
  const hasResults = Boolean(caseStudy.results && caseStudy.results.length > 0);

  // Check if approved client quote exists
  const hasQuote = Boolean(caseStudy.quote && caseStudy.quote.quote);

  // Check if gallery exists
  const hasGallery = Boolean(caseStudy.gallery && caseStudy.gallery.length > 0);

  return (
    <article className="flex-1 flex flex-col bg-white">
      {/* ============================================================
          SECTION 1 & 2: BREADCRUMBS & CASE STUDY HEADER
         ============================================================ */}
      <section className="relative w-full bg-slate-900 pt-28 pb-14 sm:pt-36 sm:pb-16 text-white border-b border-slate-800">
        <Container className="max-w-4xl">
          {/* Section 1: Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <li>
                <Link
                  href="/services/portfolio"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Portfolio</span>
                </Link>
              </li>
              <li aria-hidden="true" className="text-slate-600">
                /
              </li>
              <li aria-current="page" className="text-cyan-300 font-mono truncate max-w-xs">
                {caseStudy.title}
              </li>
            </ol>
          </nav>

          {/* Section 2: Header Information */}
          <div className="space-y-4">
            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0066FF] px-3.5 py-1 text-[11px] font-extrabold capitalize tracking-wider text-white shadow-xs">
                {caseStudy.category}
              </span>

              {caseStudy.isSample && (
                <span className="rounded-full bg-amber-400 text-slate-950 px-3 py-1 text-[10px] font-extrabold capitalize tracking-wider">
                  SAMPLE DEMONSTRATION
                </span>
              )}

              {caseStudy.isConfidential && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 px-3 py-1 text-[10px] font-bold capitalize tracking-wider text-amber-300">
                  <Lock className="h-3 w-3" />
                  CONFIDENTIAL CLIENT
                </span>
              )}
            </div>

            {/* Project Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {caseStudy.title}
            </h1>

            {/* One-sentence summary */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-3xl">
              {caseStudy.summary}
            </p>

            {/* Metadata Bar (Client, Industry, Year) */}
            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono text-slate-300">
              <div>
                <span className="block text-slate-400 text-[10px] capitalize tracking-wider">
                  Client
                </span>
                <span className="font-semibold text-white">
                  {caseStudy.isConfidential ? "Confidential client" : caseStudy.client}
                </span>
              </div>

              <div>
                <span className="block text-slate-400 text-[10px] capitalize tracking-wider">
                  Industry
                </span>
                <span className="font-semibold text-white">{caseStudy.industry}</span>
              </div>

              <div>
                <span className="block text-slate-400 text-[10px] capitalize tracking-wider">
                  Engagement Year
                </span>
                <span className="font-semibold text-white">{caseStudy.year}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================
          SECTION 3: COVER IMAGE AREA
         ============================================================ */}
      <section className="relative w-full bg-slate-900 pb-12">
        <Container className="max-w-5xl">
          <div
            className={`w-full aspect-[21/9] min-h-[260px] sm:min-h-[380px] rounded-3xl bg-gradient-to-tr ${caseStudy.coverAccentGradient} p-8 sm:p-12 flex flex-col justify-between text-white shadow-2xl relative overflow-hidden border border-slate-700`}
          >
            {/* Subtle mesh background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[10px] font-mono text-cyan-300 bg-black/40 border border-white/20 px-3 py-1 rounded-full capitalize tracking-wider">
                Case Study Visual Specification
              </span>
              <span className="text-[10px] font-mono text-white/70">
                Responsive 21:9 Aspect Crop
              </span>
            </div>

            <div className="relative z-10 my-auto text-center max-w-lg mx-auto bg-black/30 backdrop-blur-md rounded-2xl p-6 border border-white/15">
              <p className="text-sm font-mono text-white font-semibold">
                {caseStudy.coverImagePlaceholderLabel}
              </p>
              <p className="text-[11px] text-white/70 mt-1">
                Development Placeholder — Awaiting authorized client visual asset
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-white/70">
              <span>{caseStudy.category}</span>
              <span>Skilconomy Services</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================
          SECTION 4: MAIN STORY COLUMN (MAX-WIDTH ~720PX)
         ============================================================ */}
      <section className="py-16 sm:py-24 bg-white">
        <Container className="max-w-4xl">
          <div className="max-w-[720px] mx-auto space-y-14 text-slate-800">
            {/* 1. The challenge */}
            <section aria-labelledby="heading-challenge" className="space-y-4">
              <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs capitalize tracking-wider font-bold">
                <span className="h-2 w-2 rounded-full bg-[#0066FF]" />
                Phase 01
              </div>
              <h2
                id="heading-challenge"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950"
              >
                The challenge
              </h2>
              <div className="prose prose-slate max-w-none text-base sm:text-lg leading-relaxed text-slate-600">
                <p>{caseStudy.challenge}</p>
              </div>
            </section>

            {/* 2. What we did */}
            <section aria-labelledby="heading-what-we-did" className="space-y-4 border-t border-slate-100 pt-10">
              <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs capitalize tracking-wider font-bold">
                <span className="h-2 w-2 rounded-full bg-[#0066FF]" />
                Phase 02
              </div>
              <h2
                id="heading-what-we-did"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950"
              >
                What we did
              </h2>
              <div className="prose prose-slate max-w-none text-base sm:text-lg leading-relaxed text-slate-600">
                <p>{caseStudy.whatWeDid}</p>
              </div>
            </section>

            {/* 3. How we did it */}
            <section aria-labelledby="heading-how-we-did-it" className="space-y-4 border-t border-slate-100 pt-10">
              <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs capitalize tracking-wider font-bold">
                <span className="h-2 w-2 rounded-full bg-[#0066FF]" />
                Phase 03
              </div>
              <h2
                id="heading-how-we-did-it"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950"
              >
                How we did it
              </h2>
              <div className="prose prose-slate max-w-none text-base sm:text-lg leading-relaxed text-slate-600">
                <p>{caseStudy.howWeDidIt}</p>
              </div>
            </section>

            {/* 4. The outcome */}
            <section aria-labelledby="heading-outcome" className="space-y-4 border-t border-slate-100 pt-10">
              <div className="flex items-center gap-2 text-emerald-600 font-mono text-xs capitalize tracking-wider font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Phase 04
              </div>
              <h2
                id="heading-outcome"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950"
              >
                The outcome
              </h2>
              <div className="prose prose-slate max-w-none text-base sm:text-lg leading-relaxed text-slate-600">
                <p>{caseStudy.outcome}</p>
              </div>
            </section>

            {/* ============================================================
                SECTION 5: RESULT TILES (Cleanly hidden if unavailable)
               ============================================================ */}
            {hasResults && (
              <section aria-label="Key Outcomes and Results" className="pt-6">
                <h3 className="text-sm font-bold capitalize tracking-wider text-slate-400 mb-4 font-mono">
                  Verified Outcomes &amp; Performance
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {caseStudy.results!.map((res, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center"
                    >
                      <span className="block text-xs font-semibold text-slate-500 mb-1">
                        {res.label}
                      </span>
                      <span className="block text-sm font-mono font-bold text-[#0066FF]">
                        {res.metric}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 text-center mt-2 font-mono">
                  Note: Metrics reflect placeholder status until formal client verification sign-off.
                </p>
              </section>
            )}

            {/* ============================================================
                SECTION 6: OPTIONAL CLIENT QUOTE (Cleanly omitted if none)
               ============================================================ */}
            {hasQuote && (
              <section aria-label="Client Feedback" className="pt-6">
                <div className="rounded-3xl bg-blue-50/70 border border-blue-200/60 p-8 sm:p-10 relative">
                  <Quote className="h-8 w-8 text-[#0066FF] opacity-60 mb-3" />
                  <blockquote className="text-base sm:text-lg font-medium text-slate-900 italic leading-relaxed">
                    &ldquo;{caseStudy.quote!.quote}&rdquo;
                  </blockquote>
                  <div className="mt-4 pt-4 border-t border-blue-200/40 text-xs text-slate-600">
                    <strong className="block text-slate-900 font-bold">
                      {caseStudy.quote!.author}
                    </strong>
                    <span>{caseStudy.quote!.role}</span>
                  </div>
                </div>
              </section>
            )}
          </div>
        </Container>
      </section>

      {/* ============================================================
          SECTION 7: IMAGE GALLERY (3 TO 6 IMAGES WITH PLACEHOLDERS)
         ============================================================ */}
      {hasGallery && (
        <section aria-label="Project Gallery" className="py-14 sm:py-20 bg-slate-50 border-t border-slate-200/80">
          <Container className="max-w-5xl">
            <div className="text-center mb-10">
              <span className="text-[11px] font-mono capitalize tracking-widest text-slate-400 block mb-1">
                Visual Documentation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                System Gallery &amp; Blueprints
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudy.gallery!.map((img, idx) => (
                <figure
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div className="h-44 bg-gradient-to-br from-slate-800 to-slate-950 p-5 flex flex-col justify-between text-white relative">
                    <span className="text-[10px] font-mono text-cyan-300">
                      Asset 0{idx + 1}
                    </span>
                    <p className="text-xs font-mono text-white/90 font-semibold">
                      {img.title}
                    </p>
                  </div>
                  <figcaption className="p-4 text-xs text-slate-600 leading-relaxed bg-white">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ============================================================
          SECTION 8: RELATED SERVICE CARD
         ============================================================ */}
      <section className="py-12 bg-white border-t border-slate-200/80">
        <Container className="max-w-4xl">
          <div className="rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50/80 via-white to-blue-50/50 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-mono capitalize tracking-widest text-[#0066FF] font-bold">
                Associated Service Offering
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                {caseStudy.relatedService.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                {caseStudy.relatedService.tagline}
              </p>
            </div>

            <Link
              href={caseStudy.relatedService.href}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-6 py-3 text-xs sm:text-sm font-bold capitalize tracking-wider shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore This Service</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      {/* ============================================================
          SECTION 9: MORE CASE STUDIES (EXCLUDING CURRENT)
         ============================================================ */}
      {moreStudies.length > 0 && (
        <section aria-label="Additional Case Studies" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/80">
          <Container className="max-w-7xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-mono capitalize tracking-widest text-slate-400 block mb-1">
                  Related Archive
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                  More Case Studies
                </h2>
              </div>

              <Link
                href="/services/portfolio"
                className="text-xs sm:text-sm font-bold text-[#0066FF] hover:underline inline-flex items-center gap-1"
              >
                <span>View all portfolio work</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {moreStudies.map((study) => (
                <article
                  key={study.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:shadow-lg transition-all"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold capitalize tracking-wider text-[#0066FF]">
                      {study.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-950 leading-snug">
                      {study.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {study.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/services/portfolio/${study.slug}`}
                      className="text-xs font-bold text-[#0066FF] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    <span className="text-[10px] font-mono text-slate-400">
                      {study.year}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ============================================================
          SECTION 10: CLOSING CTA
         ============================================================ */}
      <section className="relative w-full bg-gradient-to-b from-[#0B63E5] via-[#0957D1] to-[#0642A8] py-20 text-white">
        <Container className="max-w-4xl text-center">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-white">
              <Sparkles className="h-3 w-3 text-[#00E5FF]" />
              PROJECT INITIATION
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Have a similar project?
            </h2>

            <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              Connect with our solution architects to structure your deliverables, scope technical
              requirements, and receive a formal quotation.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={`/contact?subject=Service%20Inquiry%20-%20${encodeURIComponent(caseStudy.category)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 text-[#0957D1] px-8 py-3.5 text-xs sm:text-sm font-extrabold capitalize tracking-wider shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send className="h-4 w-4" />
                <span>Request this service</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact?subject=General%20Consultation"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white px-7 py-3.5 text-xs sm:text-sm font-bold capitalize tracking-wider backdrop-blur-md transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4 text-[#00E5FF]" />
                <span>Request a consultation</span>
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    </article>
  );
}
