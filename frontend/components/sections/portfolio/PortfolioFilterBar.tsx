"use client";

import * as React from "react";
import { PORTFOLIO_CATEGORY_FILTERS, type ServiceCategoryFilter } from "@/lib/data/portfolio-data";

interface PortfolioFilterBarProps {
  activeCategory: string;
  onSelectCategory: (categoryKey: string) => void;
  countsByCategory: Record<string, number>;
}

export default function PortfolioFilterBar({
  activeCategory,
  onSelectCategory,
  countsByCategory,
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
      {/* Scrollable pill container */}
      <div
        role="tablist"
        aria-label="Filter portfolio by service category"
        className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth"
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
              className={`shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold capitalize tracking-wider transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF] cursor-pointer ${isSelected
                ? "bg-[#0066FF] text-white shadow-md shadow-blue-500/25 scale-[1.02]"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80"
                }`}
            >
              <span>{cat.label}</span>
              <span
                className={`inline-flex items-center justify-center rounded-full text-[10px] font-mono px-1.5 py-0.2 ${isSelected
                  ? "bg-white/20 text-white"
                  : "bg-slate-200/80 text-slate-600"
                  }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
