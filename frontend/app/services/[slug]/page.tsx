import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug, getServicesList } from "@/lib/api/services";
import ServiceDetailContent from "@/components/sections/services/ServiceDetailContent";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | Skilconomy" };
  }

  return {
    title: `${service.title} — Skilconomy Services`,
    description: service.scopeSummary,
    openGraph: {
      title: `${service.title} — Skilconomy Services`,
      description: service.scopeSummary,
      type: "website",
      locale: "en_NG",
      siteName: "Skilconomy Digital Platform",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getServicesList(),
  ]);

  if (!service) {
    notFound();
  }

  const otherServices = allServices
    .filter((s) => s.slug !== slug)
    .slice(0, 3);

  return <ServiceDetailContent service={service} otherServices={otherServices} />;
}
