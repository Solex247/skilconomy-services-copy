import { getProgrammesList } from "@/lib/api/training";
import ProgrammesListContent from "@/components/sections/training/ProgrammesListContent";

export const metadata = {
  title: "Programmes — Skilconomy Training",
  description:
    "Browse all Skilconomy training programme cohorts. Curated enterprise-oriented curricula for digital marketing, branding, full-stack development, and UI/UX design.",
};

export default async function ProgrammesPage() {
  const programmes = await getProgrammesList();
  return <ProgrammesListContent programmes={programmes} />;
}
