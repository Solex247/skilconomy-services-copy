import { Container } from "@/components/layout/Container";
import HeroWaveBackground from "@/components/layout/HeroWaveBackground";
import HeroContent from "@/components/sections/home/HeroContent";
import MarqueeTextSlider from "@/components/sections/home/MarqueeTextSlider";
import EcosystemCardsSection from "@/components/sections/home/EcosystemCardsSection";
import ThreePillars from "@/components/sections/home/ThreePillars";
import ServicesShowcase from "@/components/sections/home/ServicesShowcase";
import TrainingShowcase from "@/components/sections/home/TrainingShowcase";
import HowServicesWork from "@/components/sections/home/HowServicesWork";
import LabsShowcase from "@/components/sections/home/LabsShowcase";
import SkilemanBanner from "@/components/sections/home/SkilemanBanner";
import SelectedProjects from "@/components/sections/home/SelectedProjects";
import InsightsSection from "@/components/sections/home/InsightsSection";
import ReadyToBuildCta from "@/components/sections/home/ReadyToBuildCta";

export default function CorporateHomePage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* ============================================================
          HOMEPAGE HERO SECTION
          Featuring 3D contour wave background, high-impact headline,
          and direct call-to-actions.
         ============================================================ */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-24 md:pb-32 text-center">
        {/* Dynamic 3D Contour Wave Pattern Background */}
        <HeroWaveBackground />

        <Container className="relative z-10">
          <HeroContent />
        </Container>
      </section>

      {/* ============================================================
          SLIDER: RIGHT-TO-LEFT TEXT SLIDER (MARQUEE)
         ============================================================ */}
      <MarqueeTextSlider />

      {/* ============================================================
          ECOSYSTEM CARDS SECTION
          "The Skilconomy Ecosystem / More than a service company"
         ============================================================ */}
      <EcosystemCardsSection />

      {/* ============================================================
          THREE FOUNDATION PILLARS
          "One connected engine for growth."
         ============================================================ */}
      <ThreePillars />

      {/* ============================================================
          PILLAR 1: SERVICES SHOWCASE
          "SERVICES / Technology that moves ideas forward."
         ============================================================ */}
      <ServicesShowcase />

      {/* ============================================================
          PILLAR 2: TRAINING SHOWCASE
          "TRAINING / JANUARY 2027 / Build skills that keep you moving forward."
         ============================================================ */}
      <TrainingShowcase />

      {/* ============================================================
          HOW OUR SERVICES WORK & PROJECT CONSULTATION
          1. "How our services work / Simple Process. Real Solutions."
          2. "NEED SOMETHING SPECIFIC? / Let's discuss your project."
         ============================================================ */}
      <HowServicesWork />

      {/* ============================================================
          PILLAR 3: LABS SHOWCASE
          "SKILCONOMY LABS / Ideas become projects."
         ============================================================ */}
      <LabsShowcase />

      {/* ============================================================
          STRATEGIC MACRO THESIS: SKILEMAN
          "SKILEMAN / Building toward a larger digital economy."
         ============================================================ */}
      <SkilemanBanner />

      {/* ============================================================
          SELECTED PROJECTS
          "SELECTED PROJECTS / Built, tested and explored."
         ============================================================ */}
      <SelectedProjects />

      {/* ============================================================
          INSIGHTS & UPDATES
          "INSIGHTS & UPDATES / Ideas, progress and perspectives."
         ============================================================ */}
      <InsightsSection />

      {/* ============================================================
          CALL TO ACTION: READY TO BUILD, LEARN OR EXPLORE?
         ============================================================ */}
      <ReadyToBuildCta />
    </div>
  );
}
