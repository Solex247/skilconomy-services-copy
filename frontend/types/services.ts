/**
 * Domain types for Services Catalogue, Dynamic Pricing, and Service Detail
 */

export type PriceMode = "fixed" | "starting_at" | "campaign" | "custom_quote";

export interface CampaignInfo {
  promoPrice: string;
  regularPrice: string;
  label: string;
  offerEndsText: string;
  expiresAt: string; // ISO date string
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryKey: string;
  categoryGroup: string;
  subtitle: string;
  priceMode: PriceMode;
  priceDisplay: string;
  priceSubtitle?: string;
  campaign?: CampaignInfo;
  deliveryWindow: string;
  deliveryPillText: string;
  isAvailable: boolean;
  isPopular?: boolean;
  problemItSolves: string;
  whatYouGet: string;
  whatIsIncluded: {
    title: string;
    description: string;
  }[];
  whoItIsFor: string;
  summaryDeliverables: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  scopeSummary: string;
}

/**
 * Check if a service's campaign is currently active or expired.
 */
export function isCampaignActive(service: ServiceDetail): boolean {
  if (service.priceMode !== "campaign" || !service.campaign) {
    return false;
  }
  const expiry = new Date(service.campaign.expiresAt);
  return expiry.getTime() > Date.now();
}
