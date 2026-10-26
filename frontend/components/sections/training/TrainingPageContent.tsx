"use client";

import * as React from "react";
import TrainingHeroSection from "./TrainingHeroSection";
import TrainingPhilosophySection from "./TrainingPhilosophySection";
import TrainingCatalogueSection from "./TrainingCatalogueSection";
import TrainingHowItWorksSection from "./TrainingHowItWorksSection";
import TrainingCohortSection from "./TrainingCohortSection";
import TrainingFaqSection from "./TrainingFaqSection";
import TrainingCtaSection from "./TrainingCtaSection";
import TrainingApplyModal from "./TrainingApplyModal";

export default function TrainingPageContent() {
  const [isApplyModalOpen, setIsApplyModalOpen] = React.useState(false);
  const [selectedTrack, setSelectedTrack] = React.useState<string | undefined>();

  const handleOpenApplyModal = (track?: string) => {
    setSelectedTrack(track);
    setIsApplyModalOpen(true);
  };

  const handleCloseApplyModal = () => {
    setIsApplyModalOpen(false);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* 1. HERO SECTION WITH 3D CONTOUR WAVE BACKGROUND & 3 FEATURED CARDS */}
      <TrainingHeroSection onOpenApplyModal={() => handleOpenApplyModal()} />

      {/* 2. PHILOSOPHY SECTION ("Learn with Purpose . Build with Practice .") */}
      <TrainingPhilosophySection />

      {/* 3. PROGRAMME CATALOGUE ("Find your next learning direction.") */}
      <TrainingCatalogueSection
        onSelectProgramme={(programmeTitle) => handleOpenApplyModal(programmeTitle)}
      />

      {/* 4. HOW IT WORKS WITH PROCESS DIAGRAM & 3 STEP CARDS */}
      <TrainingHowItWorksSection
        onOpenConsultation={() => handleOpenApplyModal("General Consultation")}
      />

      {/* 5. COHORT SCHEDULE & SPECIFICATIONS ("January 2027 cohort") */}
      <TrainingCohortSection />

      {/* 6. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <TrainingFaqSection />

      {/* 7. BOTTOM CALL TO ACTION BANNER ("Your next chapter starts with what you build.") */}
      <TrainingCtaSection onOpenApplyModal={() => handleOpenApplyModal()} />

      {/* INTERACTIVE APPLICATION & CONSULTATION MODAL */}
      <TrainingApplyModal
        isOpen={isApplyModalOpen}
        onClose={handleCloseApplyModal}
        initialTrack={selectedTrack}
      />
    </div>
  );
}
