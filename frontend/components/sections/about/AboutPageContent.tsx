"use client";

import * as React from "react";
import AboutHeroSection from "./AboutHeroSection";
import AboutStorySection from "./AboutStorySection";
import AboutEcosystemSection from "./AboutEcosystemSection";
import AboutImperativesSection from "./AboutImperativesSection";
import AboutValuesSection from "./AboutValuesSection";
import AboutApproachSection from "./AboutApproachSection";
import AboutFounderSection from "./AboutFounderSection";
import AboutCtaSection from "./AboutCtaSection";

export default function AboutPageContent() {
  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION WITH 3D CONTOUR WAVE BACKGROUND */}
      <AboutHeroSection />

      {/* 2. OUR STORY WITH CIRCULAR LOGO ORBIT */}
      <AboutStorySection />

      {/* 3. ONE ECOSYSTEM, THREE CONNECTED AREAS */}
      <AboutEcosystemSection />

      {/* 4. GUIDING IMPERATIVES (MISSION & VISION) */}
      <AboutImperativesSection />

      {/* 5. WHAT GUIDES US (CORE VALUES) */}
      <AboutValuesSection />

      {/* 6. OUR APPROACH (DESIGN, STRATEGY, PROBLEM-SOLVING) */}
      <AboutApproachSection />

      {/* 7. A MESSAGE FROM OUR FOUNDER */}
      <AboutFounderSection />

      {/* 8. BOTTOM CTA BANNER: LET'S BUILD WHAT COMES NEXT */}
      <AboutCtaSection />
    </div>
  );
}
