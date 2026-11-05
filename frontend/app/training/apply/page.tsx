import type { Metadata } from "next";
import TrainingApplyPageContent from "@/components/sections/training/TrainingApplyPageContent";

export const metadata: Metadata = {
  title: "Apply Now — January 2027 Cohort | Skilconomy Academy",
  description:
    "Choose your programme and submit your candidate application for the January 2027 cohort at Skilconomy Academy.",
};

export default function TrainingApplyPage() {
  return <TrainingApplyPageContent />;
}
