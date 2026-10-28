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
      {/* 1. HERO SECTION */}
      <PortfolioHeroSection />

      {/* 2. MAIN PORTFOLIO BODY */}
      <div className="py-14 sm:py-20 flex-1">
        <Container className="max-w-7xl">
          {/* Header row for filter bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono capitalize tracking-widest text-slate-400 block mb-1">
                Catalogue Taxonomy
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
                Browse Case Studies by Domain
              </h2>
            </div>

            {/* Dev Review Toggles for Required States Testing */}
            <div className="flex items-center gap-2 self-start sm:self-auto text-[11px] font-mono text-slate-500 bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-xl">
              <span className="font-semibold text-slate-700">Review States:</span>
              <button
                type="button"
                onClick={() => setForceLaunchEmpty((prev) => !prev)}
                className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${forceLaunchEmpty
                  ? "bg-amber-500 text-white font-bold"
                  : "hover:bg-slate-200 text-slate-600"
                  }`}
                title="Toggle Launch-Day Empty State"
              >
                Launch Empty: {forceLaunchEmpty ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => setIsLoading((prev) => !prev)}
                className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${isLoading
                  ? "bg-blue-600 text-white font-bold"
                  : "hover:bg-slate-200 text-slate-600"
                  }`}
                title="Toggle Loading Skeleton"
              >
                Loading
              </button>
              <button
                type="button"
                onClick={() => setIsError((prev) => !prev)}
                className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${isError
                  ? "bg-red-600 text-white font-bold"
                  : "hover:bg-slate-200 text-slate-600"
                  }`}
                title="Toggle Error State"
              >
                Error
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mb-10">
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
        </Container>
      </div>

      {/* 3. CLOSING CTA BANNER */}
      <PortfolioClosingCta />
    </div>
  );
}
