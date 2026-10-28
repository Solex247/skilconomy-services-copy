import type { Metadata } from "next";
import ProgrammeDetailContent from "@/components/sections/training/ProgrammeDetailContent";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: `${formattedTitle} [Sample] — Skilconomy Training`,
    description: `Curriculum specifications and application guidelines for ${formattedTitle} at Skilconomy Academy.`,
  };
}

export default async function ProgrammeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  return <ProgrammeDetailContent slug={slug} />;
}
