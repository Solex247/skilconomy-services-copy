import type { Metadata } from "next";
import InsightArticleDetailContent from "@/components/sections/insights/InsightArticleDetailContent";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const formattedTitle = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${formattedTitle} — Skilconomy Insights`,
    description: `Explore engineering perspectives, technical blueprints, and architecture paradigms from Skilconomy Ltd.`,
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  return <InsightArticleDetailContent slug={slug} />;
}
