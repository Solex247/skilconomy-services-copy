import type { Metadata } from "next";
import LabsPageContent from "@/components/sections/labs/LabsPageContent";

export const metadata: Metadata = {
  title: "Skilconomy Labs — Ideas Into Digital Experiences",
  description:
    "Skilconomy Labs is where the Skilconomy ecosystem focuses on exploring data and developing digital solutions, proprietary ventures, and applied AI tools.",
  openGraph: {
    title: "Skilconomy Labs — Ideas Into Digital Experiences",
    description:
      "Venture incubation, applied AI research, and exploratory software engineering.",
  },
};

export default function LabsPage() {
  return <LabsPageContent />;
}
