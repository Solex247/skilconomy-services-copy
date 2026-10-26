import type { Metadata } from "next";
import { getServicesList } from "@/lib/api/services";
import ConsultationForm from "@/components/sections/services/ConsultationForm";

export const metadata: Metadata = {
  title: "Request a Consultation — Skilconomy",
  description:
    "Not sure which service fits your needs? Request a consultation with our enterprise strategists. We review requirements, align capability options, and guide you to the right solution.",
};

export default async function ConsultationPage() {
  const services = await getServicesList();
  return <ConsultationForm services={services} />;
}
