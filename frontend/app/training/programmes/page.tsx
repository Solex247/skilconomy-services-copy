import type { Metadata } from "next";
import ProgrammesListingContent from "@/components/sections/training/ProgrammesListingContent";

export const metadata: Metadata = {
  title: "Programmes — Skilconomy Academy",
  description:
    "Curated enterprise-oriented curricula designed for structured skills development across software engineering, digital marketing, brand strategy, and product design.",
};

export default function ProgrammesPage() {
  return <ProgrammesListingContent />;
}
