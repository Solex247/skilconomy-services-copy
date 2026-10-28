"use client";

import * as React from "react";
import SkilemanHeroSection from "./SkilemanHeroSection";
import SkilemanProblemSection from "./SkilemanProblemSection";
import SkilemanFounderSection from "./SkilemanFounderSection";
import SkilemanVisionSection from "./SkilemanVisionSection";
import SkilemanEcosystemDiagram from "./SkilemanEcosystemDiagram";
import SkilemanProductAreasSection from "./SkilemanProductAreasSection";
import SkilemanVideoSection from "./SkilemanVideoSection";
import SkilemanRoadmapSection from "./SkilemanRoadmapSection";
import SkilemanClosingCtaSection from "./SkilemanClosingCtaSection";

export default function SkilemanPageContent() {
  return (
    <div className="flex-1 flex flex-col bg-[#F5F5F5]">
      {/* 1. HERO WITH FLAGSHIP LABEL, CONFIGURABLE STATUS BADGE & ASPIRATION */}
      <SkilemanHeroSection />

      {/* 2. THE PROBLEM (3 APPROVED THEMES) */}
      <SkilemanProblemSection />

      {/* 3. WHY WE ARE BUILDING IT (FOUNDER-LED NARRATIVE & QUOTE) */}
      <SkilemanFounderSection />

      {/* 4. THE VISION (LONG-TERM UNIFIED INFRASTRUCTURE) */}
      <SkilemanVisionSection />

      {/* 5. HOW IT CONNECTS TO SKILCONOMY (VISUAL ECOSYSTEM DIAGRAM) */}
      <SkilemanEcosystemDiagram />

      {/* 6. PLANNED PRODUCT AREAS (9 CARDS WITH PLANNED BADGES) */}
      <SkilemanProductAreasSection />

      {/* 7. FOUNDER VISION VIDEO (OPTIONAL, LABELED DEV PLACEHOLDER) */}
      <SkilemanVideoSection />

      {/* 8. OPTIONAL ROADMAP (4 PENDING MILESTONES, ZERO INVENTED DATES) */}
      <SkilemanRoadmapSection />

      {/* 9. CLOSING CTA (GET IN TOUCH & EXPLORE LABS) */}
      <SkilemanClosingCtaSection />
    </div>
  );
}
