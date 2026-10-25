import type { Metadata } from "next";
import TrainingPageContent from "@/components/sections/training/TrainingPageContent";

export const metadata: Metadata = {
  title: "Training Academy — Build Skills, Build Projects | Skilconomy",
  description:
    "Accelerate your practical digital and engineering capabilities with cohort-based learning, verified industry technology mentors, and hands-on production engineering practice. January 2027 Cohort now enrolling.",
  openGraph: {
    title: "Skilconomy Training Academy — Build Skills. Build Projects.",
    description:
      "Industry-aligned technology acceleration programmes, practical software engineering, and production-grade capstone portfolios.",
  },
};

export default function TrainingPage() {
  return <TrainingPageContent />;
}
