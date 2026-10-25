import type { Metadata } from "next";
import LabsPageContent from "@/components/sections/labs/LabsPageContent";
import { getLabsContent } from "@/lib/api/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLabsContent();

  return {
    title: `Skilconomy Labs — ${content.title}`,
    description: content.description,
    keywords: [
      "Skilconomy Labs",
      "Applied AI research",
      "Venture incubation",
      "Autonomous systems",
      "Sci Run",
      "Skileman",
      "Software innovation Nigeria",
    ],
    openGraph: {
      title: `Skilconomy Labs — ${content.title}`,
      description: content.tagline,
      type: "website",
      locale: "en_NG",
      siteName: "Skilconomy Digital Platform",
    },
    twitter: {
      card: "summary_large_image",
      title: `Skilconomy Labs — ${content.title}`,
      description: content.tagline,
    },
  };
}

export default async function LabsPage() {
  const content = await getLabsContent();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    name: "Skilconomy Labs",
    description: content.description,
    url: "https://skilconomy.com/labs",
    department: content.ventures.map((v) => ({
      "@type": "Product",
      name: v.title,
      description: v.description,
      status: v.status,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LabsPageContent initialContent={content} />
    </>
  );
}
