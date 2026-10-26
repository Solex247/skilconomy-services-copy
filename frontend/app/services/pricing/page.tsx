import type { Metadata } from "next";
import PricingIndexPage from "@/components/sections/services/PricingIndexPage";
import { getServicesList } from "@/lib/api/services";

export const metadata: Metadata = {
  title: "Pricing — Transparent Service Rates | Skilconomy",
  description:
    "Browse all Skilconomy service pricing in one place. View current prices, active campaign promotions, delivery windows, and availability states across every category.",
};

export default async function PricingPage() {
  const services = await getServicesList();
  return <PricingIndexPage services={services} />;
}
