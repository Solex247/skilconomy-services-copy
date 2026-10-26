import type { Metadata } from "next";
import LabsStatusContent from "@/components/sections/labs/LabsStatusContent";
import { getLabsContent } from "@/lib/api/content";

export const metadata: Metadata = {
  title: "Labs Status & Ventures Telemetry — Skilconomy Labs",
  description:
    "Real-time venture lifecycle monitor, status telemetry, and active project registry across Skilconomy Labs research tracks and autonomous products.",
  openGraph: {
    title: "Labs Status & Ventures Telemetry — Skilconomy Labs",
    description:
      "Real-time venture lifecycle monitor, status telemetry, and active project registry across Skilconomy Labs.",
    type: "website",
    locale: "en_NG",
    siteName: "Skilconomy Digital Platform",
  },
};

export default async function LabsStatusPage() {
  const content = await getLabsContent();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DataCatalog",
    name: "Skilconomy Labs Status Registry",
    description: "Operational status and telemetry for Skilconomy Labs ventures and research tracks.",
    url: "https://skilconomy.com/labs/status",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LabsStatusContent content={content} />
    </>
  );
}
