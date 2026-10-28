import type { Metadata } from "next";
import PortfolioPageContent from "@/components/sections/portfolio/PortfolioPageContent";

export const metadata: Metadata = {
  title: "Portfolio — Selected Client Projects & Case Studies | Skilconomy Services",
  description:
    "Explore case studies and engineering milestones delivered through Skilconomy Services across corporate web architecture, cloud systems, product design, and AI automation.",
  openGraph: {
    title: "Portfolio — Selected Client Projects | Skilconomy Services",
    description:
      "Selected engineering work and client case studies delivered through Skilconomy Services.",
    type: "website",
    url: "https://services.skilconomy.com/portfolio",
  },
};

export default function ServicesPortfolioPage() {
  return <PortfolioPageContent />;
}
