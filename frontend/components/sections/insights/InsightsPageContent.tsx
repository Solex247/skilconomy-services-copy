"use client";

import * as React from "react";
import InsightsHeroSection from "./InsightsHeroSection";
import InsightsFeaturedSection from "./InsightsFeaturedSection";
import InsightsArticlesSection from "./InsightsArticlesSection";
import InsightsCtaSection from "./InsightsCtaSection";

export default function InsightsPageContent() {
  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION WITH 3D CONTOUR WAVE BACKGROUND */}
      <InsightsHeroSection />

      {/* 2. FEATURED INSIGHT CARD */}
      <InsightsFeaturedSection />

      {/* 3. FILTER TABS + ARTICLES GRID WITH LOAD MORE */}
      <InsightsArticlesSection />

      {/* 4. BOTTOM CTA: KEEP EXPLORING */}
      <InsightsCtaSection />
    </div>
  );
}
