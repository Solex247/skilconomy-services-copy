import type { Metadata } from "next";
import ServicesHeroSection from "@/components/sections/services/ServicesHeroSection";
import ServiceCatalogueSection from "@/components/sections/services/ServiceCatalogueSection";
import ServicesHowItWorksSection from "@/components/sections/services/ServicesHowItWorksSection";
import ServicesFaqSection from "@/components/sections/services/ServicesFaqSection";
import ServicesConsultationSection from "@/components/sections/services/ServicesConsultationSection";

export const metadata: Metadata = {
  title: "Services — Technology, Growth, Branding & Media | Skilconomy",
  description:
    "Business growth, technology, branding and media in one place. Explore our end-to-end digital services, transparent pricing frameworks and turnaround times.",
};

export default function ServicesPage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION WITH 3D CONTOUR WAVE BACKGROUND & FEATURE CARDS */}
      <ServicesHeroSection />

      {/* 2. SERVICE CATALOGUE WITH SEARCH, FILTER PILLS & 9 DETAILED SERVICE CARDS */}
      <ServiceCatalogueSection />

      {/* 3. HOW IT WORKS WITH PROCESS DIAGRAM & 4 STEP CARDS */}
      <ServicesHowItWorksSection />

      {/* 4. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <ServicesFaqSection />

      {/* 5. PROJECT CONSULTATION & SCOPING FORM */}
      <ServicesConsultationSection />
    </div>
  );
}
