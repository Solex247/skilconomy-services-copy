"use client";

import * as React from "react";
import { Container } from "@/components/layout/Container";
import PortfolioHeroSection from "./PortfolioHeroSection";
import PortfolioFilterBar from "./PortfolioFilterBar";
import PortfolioFeaturedCard from "./PortfolioFeaturedCard";
import PortfolioGrid from "./PortfolioGrid";
import PortfolioClosingCta from "./PortfolioClosingCta";
import {
  PORTFOLIO_CATEGORY_FILTERS,
  FEATURED_CASE_STUDY,
  SAMPLE_CASE_STUDIES,
  PORTFOLIO_CONFIG,
  type CaseStudyItem,
} from "@/lib/data/portfolio-data";

export default function PortfolioPageContent() {
  const [activeCategory, setActiveCategory] = React.useState<string>("all");
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isError, setIsError] = React.useState<boolean>(false);
  const [forceLaunchEmpty, setForceLaunchEmpty] = React.useState<boolean>(PORTFOLIO_CONFIG.forceEmptyState);

  // All available studies according to sample config
  const allAvailableStudies: CaseStudyItem[] = React.useMemo(() => {
    if (forceLaunchEmpty) return [];
    if (!PORTFOLIO_CONFIG.includeSampleContent) {
      return [FEATURED_CASE_STUDY, ...SAMPLE_CASE_STUDIES].filter((s) => !s.isSample);
    }
    return [FEATURED_CASE_STUDY, ...SAMPLE_CASE_STUDIES];
  }, [forceLaunchEmpty]);

  // Compute category counts
  const countsByCategory = React.useMemo(() => {
    const counts: Record<string, number> = { all: allAvailableStudies.length };
    PORTFOLIO_CATEGORY_FILTERS.forEach((filter) => {
      if (filter.key !== "all") {
        counts[filter.key] = allAvailableStudies.filter(
          (item) => item.categoryKey === filter.key
        ).length;
      }
    });
    return counts;
  }, [allAvailableStudies]);

  // Filtered studies
  const filteredStudies = React.useMemo(() => {
    if (activeCategory === "all") {
      // Return the 6 grid demonstration studies (excluding featured from grid when on 'all' to avoid duplication)
      return allAvailableStudies.filter((s) => !s.isFeatured);
    }
    return allAvailableStudies.filter((item) => item.categoryKey === activeCategory);
  }, [allAvailableStudies, activeCategory]);

  const handleRetry = () => {
    setIsError(false);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  const handleResetFilter = () => {
    setActiveCategory("all");
  };

  // Determine if featured card should be displayed
  const showFeatured =
    activeCategory === "all" &&
    !isLoading &&
    !isError &&
    !forceLaunchEmpty &&
    allAvailableStudies.length > 0;

  return (
    <div className="flex-1 flex flex-col bg-[#FAFAFA]">
      {/* 1. HERO SECTION — Platform standardized layout with HeroWaveBackground */}
      <PortfolioHeroSection />

      {/* 2. MAIN PORTFOLIO BODY */}
      <section className="py-14 sm:py-20 flex-1">
        <Container className="max-w-7xl">
          {/* Section Header */}
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#007AFF] mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#007AFF]" />
              <span>CATALOGUE TAXONOMY</span>
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
              Browse Case Studies by Domain
            </h2>
            <p className="mt-2 text-sm text-slate-500 max-w-xl mx-auto">
              Filter verified engineering deliveries, cloud architectures, and digital identity systems.
            </p>
          </div>

          {/* Category Filter Pills (Responsive wrapped layout with no horizontal scrollbar) */}
          <div className="mb-12">
            <PortfolioFilterBar
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              countsByCategory={countsByCategory}
            />
          </div>

          {/* Featured Case Study (prominently displayed on "All" view) */}
          {showFeatured && <PortfolioFeaturedCard caseStudy={FEATURED_CASE_STUDY} />}

          {/* Case Studies Grid */}
          <PortfolioGrid
            caseStudies={filteredStudies}
            isLoading={isLoading}
            isError={isError}
            onRetry={handleRetry}
            onResetFilter={handleResetFilter}
            isFilterActive={activeCategory !== "all"}
            isLaunchDayEmpty={forceLaunchEmpty}
          />

          {/* Dev Review Toggles for QA verification */}
          <div className="mt-16 pt-8 border-t border-slate-200/60 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-slate-500">
            <span className="font-semibold text-slate-600">QA Review States:</span>
            <button
              type="button"
              onClick={() => setForceLaunchEmpty((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                forceLaunchEmpty
                  ? "bg-amber-500 text-white border-amber-600 font-bold"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200"
              }`}
              title="Toggle Launch-Day Empty State"
            >
              Empty: {forceLaunchEmpty ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setIsLoading((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                isLoading
                  ? "bg-[#007AFF] text-white border-blue-600 font-bold"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200"
              }`}
              title="Toggle Loading Skeleton"
            >
              Loading Skeleton
            </button>
            <button
              type="button"
              onClick={() => setIsError((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                isError
                  ? "bg-red-600 text-white border-red-700 font-bold"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200"
              }`}
              title="Toggle Error State"
            >
              Error State
            </button>
          </div>
        </Container>
      </section>

      {/* 3. CLOSING CTA BANNER */}
      <PortfolioClosingCta />
    </div>
  );
}
