import type { Metadata } from "next";
import LabsVentureDetailContent from "@/components/sections/labs/LabsVentureDetailContent";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const formattedName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${formattedName} — Skilconomy Labs Venture`,
    description: `Experimental venture protocol specifications and architecture for ${formattedName} at Skilconomy Labs.`,
  };
}

export default async function LabsVenturePage({ params }: PageProps) {
  const { slug } = await params;
  return <LabsVentureDetailContent slug={slug} initialScenario="public" />;
}
