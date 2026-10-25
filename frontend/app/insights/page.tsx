import type { Metadata } from "next";
import InsightsPageContent from "@/components/sections/insights/InsightsPageContent";

export const metadata: Metadata = {
  title: "Insights — Ideas, Perspectives & Insights | Skilconomy",
  description:
    "Explore ideas, practical guidance, and perspectives on design, technology, digital innovation, and professional growth from the Skilconomy team.",
  openGraph: {
    title: "Skilconomy Insights — Ideas, Perspectives & Insights",
    description:
      "Technical perspectives, engineering blueprints, and strategic analysis from the Skilconomy team.",
  },
};

export default function InsightsPage() {
  return <InsightsPageContent />;
}
