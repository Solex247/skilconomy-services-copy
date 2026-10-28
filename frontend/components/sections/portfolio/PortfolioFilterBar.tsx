"use client";

import * as React from "react";
import { PORTFOLIO_CATEGORY_FILTERS, type ServiceCategoryFilter } from "@/lib/data/portfolio-data";

interface PortfolioFilterBarProps {
  activeCategory: string;
  onSelectCategory: (categoryKey: string) => void;
  countsByCategory?: Record<string, number>;
}

export default function PortfolioFilterBar({
  activeCategory,
  onSelectCategory,
  countsByCategory = {},
}: PortfolioFilterBarProps) {
  const tabsRef = React.useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const total = PORTFOLIO_CATEGORY_FILTERS.length;
    let nextIndex = index;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextIndex = (index + 1) % total;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nextIndex = (index - 1 + total) % total;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = total - 1;
    }

    if (nextIndex !== index) {
      tabsRef.current[nextIndex]?.focus();
      onSelectCategory(PORTFOLIO_CATEGORY_FILTERS[nextIndex].key);
    }
  };

  return (
    <div className="w-full">
      {/* Wrapped, responsive pill layout matching design system (no horizontal scrollbar) */}
      <div
        role="tablist"
        aria-label="Filter case studies by domain"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
      >
        {PORTFOLIO_CATEGORY_FILTERS.map((cat: ServiceCategoryFilter, idx: number) => {
          const isSelected = activeCategory === cat.key;
          const count = countsByCategory[cat.key] ?? 0;

          return (
            <button
              key={cat.key}
              ref={(el) => {
                tabsRef.current[idx] = el;
              }}
              role="tab"
              aria-selected={isSelected}
              aria-controls="portfolio-grid-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onSelectCategory(cat.key)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF] focus-visible:ring-offset-2 cursor-pointer ${
                isSelected
                  ? "bg-[#007AFF] text-white shadow-sm shadow-blue-500/30 scale-[1.02]"
                  : "bg-[#EEF2F6] hover:bg-slate-200/90 text-slate-700 hover:text-slate-900 border border-transparent"
              }`}
            >
              <span>{cat.label}</span>
              {/* Accessible count for screen readers */}
              <span className="sr-only">({count} case studies)</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
