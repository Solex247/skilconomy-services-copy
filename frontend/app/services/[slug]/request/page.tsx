import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/api/services";
import ServiceRequestForm from "@/components/sections/services/ServiceRequestForm";

interface ServiceRequestPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ServiceRequestPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found | Skilconomy" };
  return {
    title: `Request: ${service.title} — Skilconomy`,
    description: `Submit a service request for ${service.title}. Our team will review specifications before any contract or kickoff.`,
  };
}

export default async function ServiceRequestPage({ params }: ServiceRequestPageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  return <ServiceRequestForm service={service} />;
}
