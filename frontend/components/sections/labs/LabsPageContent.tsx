"use client";

import * as React from "react";
import type { LabsContent } from "@/types/content";
import LabsHeroSection from "./LabsHeroSection";
import LabsSkilemanSection from "./LabsSkilemanSection";
import LabsVenturesSection from "./LabsVenturesSection";
import LabsMethodologySection from "./LabsMethodologySection";
import LabsCtaSection from "./LabsCtaSection";

interface LabsPageContentProps {
  initialContent?: LabsContent;
}

export default function LabsPageContent({ initialContent }: LabsPageContentProps) {
  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION WITH 3D CONTOUR WAVE BACKGROUND & 3 PILLAR CARDS */}
      <LabsHeroSection />

      {/* 2. FLAGSHIP VENTURE: SKILEMAN */}
      <LabsSkilemanSection />

      {/* 3. OUR VENTURES GRID (DYNAMIC VENTURES & STATUS) */}
      <LabsVenturesSection ventures={initialContent?.ventures} />

      {/* 4. METHODOLOGY: FROM EXPLORATION TO REFINEMENT */}
      <LabsMethodologySection />

      {/* 5. BOTTOM CTA BANNER: LET'S DISCUSS YOUR PROJECT */}
      <LabsCtaSection />
    </div>
  );
}
