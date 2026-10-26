import { notFound } from "next/navigation";
import { getProgrammeBySlug, getProgrammesList } from "@/lib/api/training";
import ProgrammeDetailContent from "@/components/sections/training/ProgrammeDetailContent";

interface ProgrammeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const programmes = await getProgrammesList();
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProgrammeDetailPageProps) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  if (!programme) {
    return { title: "Programme Not Found — Skilconomy Training" };
  }
  return {
    title: `${programme.title} — Skilconomy Training`,
    description: programme.description.replace(/\[.*?\]/g, "").trim(),
  };
}

export default async function ProgrammeDetailPage({ params }: ProgrammeDetailPageProps) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  if (!programme) notFound();

  const allProgrammes = await getProgrammesList();
  const related = allProgrammes.filter((p) => programme.relatedSlugs.includes(p.slug));

  return <ProgrammeDetailContent programme={programme} relatedProgrammes={related} />;
}
