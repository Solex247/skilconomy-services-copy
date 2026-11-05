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

import type { Metadata } from "next";
import { getCorporateContent } from "@/lib/api/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getCorporateContent();
  return {
    title: "Skilconomy — Building Digital Value Through Technology, Practical Skills & Innovation",
    description: content.hero.subheadline,
    openGraph: {
      title: "Skilconomy — Digital Platform",
      description: content.hero.subheadline,
      type: "website",
      locale: "en_NG",
      siteName: "Skilconomy Ltd",
    },
    twitter: {
      card: "summary_large_image",
      title: "Skilconomy — Digital Platform",
      description: content.hero.subheadline,
    },
  };
}

export default async function CorporateHomePage() {
  const content = await getCorporateContent();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Skilconomy Ltd",
    url: "https://skilconomy.com",
    logo: "https://skilconomy.com/logo.png",
    description: content.hero.subheadline,
    sameAs: [
      "https://github.com/Skilconomy-Labs",
      "https://twitter.com/skilconomy",
    ],
  };
  return (
    <div className="flex-1 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ============================================================
          HOMEPAGE HERO SECTION
          Featuring 3D contour wave background, high-impact headline,
          and direct call-to-actions.
         ============================================================ */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 md:pt-40 pb-24 md:pb-32 text-center">
        {/* Dynamic 3D Contour Wave Pattern Background */}
        <HeroWaveBackground animated />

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
