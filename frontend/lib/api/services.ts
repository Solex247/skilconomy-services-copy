import { apiClient } from "./client";
import type { ServiceDetail } from "@/types/services";

/**
 * Static catalogue — source of truth until backend is live.
 * Prices are intentionally "pending" per the design spec.
 * Campaign `expiresAt` drives the active/expired banner automatically.
 */
export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "corp-web-starter",
    slug: "corporate-website-starter",
    title: "Corporate Website Starter [Sample]",
    category: "Website Development",
    categoryKey: "website-development",
    categoryGroup: "WEBSITE DEVELOPMENT",
    subtitle: "Full-stack web implementation",
    priceMode: "fixed",
    priceDisplay: "₦ [price pending]",
    priceSubtitle: "Standard scope",
    deliveryWindow: "3 to 5 working days",
    deliveryPillText: "3 to 5 working days",
    isAvailable: true,
    isPopular: true,
    problemItSolves:
      "Organisations frequently lose institutional credibility and prospective customer connections due to fragmented digital touchpoints, sluggish load times, and poor or non-existent SEO across devices.",
    whatYouGet:
      "A full-stack, pixel-perfect web application built to run across all screen sizes with scalable architecture, lightning-fast Core Web Vitals, flagship performance, and a modular content foundation tailored to your organisational taxonomy.",
    whatIsIncluded: [
      {
        title: "Responsive layout architecture",
        description: "Tailored desktop, tablet, and mobile interface templates using the best fit for modern viewports.",
      },
      {
        title: "Design system compliance",
        description: "Unified typography scales, semantic tokens, and brand-enforced design patterns applied consistently.",
      },
      {
        title: "Core SEO & performance optimisation",
        description: "Fast asset pipelines, semantic markup, and dynamic meta OpenGraph suite.",
      },
      {
        title: "Guest form & table integration",
        description: "Rebooking lookups and intelligent capture mechanics ready for production QA.",
      },
      {
        title: "WCAG 2.1 AA accessibility audit",
        description: "High-contrast ratios of 4.5:1 in all elements, with full keyboard navigation support.",
      },
      {
        title: "Documentation & handover",
        description: "Comprehensive codebases documentation: administrative, instructions, and deployment guides.",
      },
    ],
    whoItIsFor:
      "Growth-phase nurse, SMBs, and corporations utilising any by-compliant digital focus without unnecessary cost overhead. Ideal for teams seeking deterministic delivery within a verified time frame.",
    summaryDeliverables: [
      "Fully responsive + scalable layout",
      "WCAG 2.1 AA certified markup",
      "Production-ready handover documentation",
    ],
    faqs: [
      {
        question: "Can I request modifications after deployment?",
        answer: "Yes, post-deployment change requests are handled via a scoped amendment engagement.",
      },
      {
        question: "What assets do I need to supply beforehand?",
        answer: "Brand assets (logo, colours, fonts) and any approved copy or content. Our team handles the technical implementation.",
      },
      {
        question: "Can this be bundled with brand identity services?",
        answer: "Yes. Bundle pricing is available when you combine website development with our brand identity package.",
      },
    ],
    scopeSummary: "Turnkey web presence built for enterprise credibility.",
  },
  {
    id: "mobile-app-design",
    slug: "mobile-app-product-design",
    title: "Mobile App Product Design [Sample]",
    category: "UX/UI Design",
    categoryKey: "ux-ui-design",
    categoryGroup: "UX/UI DESIGN",
    subtitle: "Cross-platform prototype",
    priceMode: "starting_at",
    priceDisplay: "From ₦ [price pending]",
    priceSubtitle: "Component based",
    deliveryWindow: "7 to 10 working days",
    deliveryPillText: "7 to 10 working days",
    isAvailable: true,
    problemItSolves:
      "Digital products fail to gain adoption not from poor ideas, but from friction-laden user flows and inconsistent visual hierarchies that erode trust on first interaction.",
    whatYouGet:
      "Complete end-to-end product design lifecycle: user research synthesis, wireframing, interactive prototypes, and design system that your engineering team can implement immediately.",
    whatIsIncluded: [
      { title: "User journey mapping", description: "Structured flow diagrams identifying drop-off risks and conversion opportunities." },
      { title: "High-fidelity Figma prototype", description: "Interactive clickable prototype covering all primary user journeys." },
      { title: "Component library", description: "Production-ready design tokens, components, and spacing conventions." },
      { title: "Accessibility review", description: "Contrast ratios, touch target sizing, and WCAG 2.1 AA alignment checks." },
    ],
    whoItIsFor: "Product teams, early-stage founders, and enterprises expanding to mobile channels.",
    summaryDeliverables: [
      "User journey maps & information architecture",
      "Interactive Figma prototype",
      "Design system component library",
    ],
    faqs: [
      { question: "Do you deliver source Figma files?", answer: "Yes, all source files are transferred upon final milestone sign-off." },
      { question: "Can you also build the application?", answer: "Yes, design-to-development bundles are available with our frontend engineering team." },
    ],
    scopeSummary: "Complete UI/UX workflow discovery, interactive prototypes, and design system.",
  },
  {
    id: "brand-identity",
    slug: "executive-brand-identity",
    title: "Executive Brand Identity Kit [Sample]",
    category: "Branding",
    categoryKey: "branding",
    categoryGroup: "BRANDING",
    subtitle: "Comprehensive brand suite",
    priceMode: "campaign",
    priceDisplay: "₦ [promo pending]",
    priceSubtitle: "₦ [price pending]",
    campaign: {
      promoPrice: "₦ [promo pending]",
      regularPrice: "₦ [price pending]",
      label: "Campaign",
      offerEndsText: "Offer ends [date]",
      expiresAt: "2027-03-01T00:00:00Z",
    },
    deliveryWindow: "5 to 7 working days",
    deliveryPillText: "5 to 7 working days",
    isAvailable: true,
    problemItSolves:
      "Inconsistent visual identity fragments trust across customer touchpoints and weakens competitive positioning in a saturated market.",
    whatYouGet:
      "Strategic brand positioning, primary identity marks, typography rules, colour token palettes, corporate stationery, and a comprehensive digital brand guidebook.",
    whatIsIncluded: [
      { title: "Logomark design", description: "Primary, secondary, and monochrome logomark variations in all required formats." },
      { title: "Typography system", description: "Curated typeface pairing with scale definitions and usage rules." },
      { title: "Colour token palette", description: "Primary, secondary, surface, and semantic colour definitions." },
      { title: "Corporate stationery", description: "Letterhead, business card, email signature, and presentation cover." },
      { title: "Brand guidebook", description: "PDF and Figma-based comprehensive brand usage documentation." },
    ],
    whoItIsFor: "Founders, growing SMBs, and enterprises refreshing their market identity.",
    summaryDeliverables: [
      "Logomark in all required formats",
      "Typography & colour system",
      "Corporate stationery suite",
      "Digital brand guidebook",
    ],
    faqs: [
      { question: "How many logo concepts do you provide?", answer: "We present three distinct strategic directions during discovery, then refine the selected direction to completion." },
      { question: "What file formats are delivered?", answer: "SVG, PNG, PDF, and source AI/Figma files are all included." },
    ],
    scopeSummary: "Strategic brand positioning, primary marks, typography rules and collateral.",
  },
  {
    id: "ai-workflows",
    slug: "custom-workflow-ai-pipelines",
    title: "Custom Workflow & AI Pipelines [Sample]",
    category: "AI & Automation",
    categoryKey: "ai-automation",
    categoryGroup: "AI & AUTOMATION",
    subtitle: "Consultation required",
    priceMode: "custom_quote",
    priceDisplay: "Custom quote",
    deliveryWindow: "Bespoke SLA",
    deliveryPillText: "Bespoke SLA",
    isAvailable: true,
    problemItSolves:
      "Repetitive enterprise operations consume disproportionate engineering cycles and introduce human error risks in finance reconciliation, document routing, and customer operations.",
    whatYouGet:
      "Custom multi-agent AI workflows, deterministic automation pipelines, and embedded observability to drive operational efficiency at enterprise scale.",
    whatIsIncluded: [
      { title: "Process discovery workshop", description: "Structured workshop mapping current state and identifying automation ROI opportunities." },
      { title: "Agent workflow design", description: "LLM-powered decision trees with human-in-the-loop escalation paths." },
      { title: "Integration layer", description: "API connectors to your existing ERP, CRM, or data warehouse." },
      { title: "Observability dashboard", description: "Real-time pipeline monitoring, error alerting, and throughput metrics." },
    ],
    whoItIsFor: "Mid-to-large enterprises with repetitive back-office or operational workflows seeking measurable efficiency gains.",
    summaryDeliverables: [
      "Process discovery report",
      "Custom agent workflow implementation",
      "Integration connectors",
      "Observability dashboard",
    ],
    faqs: [
      { question: "Do you provide ongoing maintenance?", answer: "Yes, retainer-based maintenance and optimisation agreements are available post-deployment." },
      { question: "What LLM providers do you support?", answer: "We support OpenAI, Anthropic, Google Gemini, and custom fine-tuned models depending on compliance requirements." },
    ],
    scopeSummary: "Automates repetitive enterprise operations flows with custom vector workflows.",
  },
  {
    id: "venture-launchpad",
    slug: "founder-venture-launchpad",
    title: "Founder Venture Launchpad [Sample]",
    category: "Business Setup Packages",
    categoryKey: "business-setup-packages",
    categoryGroup: "BUSINESS SETUP PACKAGES",
    subtitle: "Set-it-and-start cohort",
    priceMode: "fixed",
    priceDisplay: "₦ [price pending]",
    priceSubtitle: "Cohort based",
    deliveryWindow: "Next Cohort",
    deliveryPillText: "Next Cohort",
    isAvailable: true,
    problemItSolves:
      "Founders waste critical early momentum navigating fragmented vendor relationships for company registration, brand, and digital infrastructure.",
    whatYouGet:
      "All-in-one cohort execution package including digital incorporation, brand foundation, and launch-ready web presence — delivered in a single coordinated sprint.",
    whatIsIncluded: [
      { title: "Company registration advisory", description: "CAC filing guidance and documentation checklist for Nigerian entity formation." },
      { title: "Brand foundation", description: "Logo, colour palette, and essential stationery to launch with confidence." },
      { title: "Launch website", description: "Single-page or multi-page digital presence ready for soft launch." },
      { title: "Operations setup", description: "Business email, file management, and basic analytics instrumentation." },
    ],
    whoItIsFor: "Early-stage founders and solopreneurs launching their first venture in Africa.",
    summaryDeliverables: [
      "CAC registration advisory",
      "Brand foundation kit",
      "Launch-ready web presence",
      "Business operations setup",
    ],
    faqs: [
      { question: "Is this for registered companies only?", answer: "No. This package is designed for founders at the very beginning of their journey, including pre-registration stage." },
      { question: "When is the next cohort?", answer: "Cohorts run quarterly. Contact us to join the waitlist for the next intake." },
    ],
    scopeSummary: "All-in-one cohort execution package including digital incorporation flows and expats automation.",
  },
  {
    id: "cac-filing",
    slug: "expedited-corporate-filing",
    title: "Expedited Corporate Filing [Sample]",
    category: "CAC Registration & Corporate Compliance",
    categoryKey: "cac-registration",
    categoryGroup: "CAC REGISTRATION & CORPORATE COMPLIANCE",
    subtitle: "Statutory filing commission",
    priceMode: "fixed",
    priceDisplay: "₦ [price pending]",
    priceSubtitle: "Statutory filing added",
    deliveryWindow: "Standard timeline",
    deliveryPillText: "Standard timeline",
    isAvailable: true,
    problemItSolves:
      "CAC registration complexity and documentation errors result in costly delays and compliance exposure for growing businesses.",
    whatYouGet:
      "Accurate, professionally managed CAC incorporation and compliance filing process with status tracking and document handover.",
    whatIsIncluded: [
      { title: "Documentation review", description: "Pre-submission review of all required incorporation documents." },
      { title: "CAC submission management", description: "Coordinated filing with the Corporate Affairs Commission on your behalf." },
      { title: "Compliance checklist", description: "Post-registration checklist covering mandatory compliance obligations." },
      { title: "Certificate delivery", description: "Certified digital copy of incorporation certificate and filing records." },
    ],
    whoItIsFor: "Entrepreneurs, SMEs, and growth-stage companies requiring efficient CAC incorporation or compliance filing.",
    summaryDeliverables: ["CAC incorporation certificate", "Compliance checklist", "Filing records"],
    faqs: [
      { question: "Do statutory fees apply separately?", answer: "Yes. Government filing fees are charged at cost and itemised separately from the service fee." },
      { question: "How long does registration take?", answer: "Typically 5–10 working days depending on CAC processing queues and document completeness." },
    ],
    scopeSummary: "Official CAC incorporation processing and compliance registry check.",
  },
  {
    id: "pitch-deck",
    slug: "investor-pitch-deck-design",
    title: "Investor Pitch Deck Design [Sample]",
    category: "Pitch Decks",
    categoryKey: "pitch-decks",
    categoryGroup: "PITCH DECKS",
    subtitle: "Up to 15 slides",
    priceMode: "fixed",
    priceDisplay: "₦ [price pending]",
    deliveryWindow: "5 working days",
    deliveryPillText: "5 working days",
    isAvailable: true,
    problemItSolves:
      "Founders lose investment interest due to poorly structured narratives and visually weak pitch presentations.",
    whatYouGet:
      "Institutional investor-standard pitch deck structured for narrative clarity, metrics credibility, and high-impact visual delivery.",
    whatIsIncluded: [
      { title: "Narrative structure", description: "Story arc built around problem, solution, market, traction, and ask." },
      { title: "Slide design", description: "Premium layout design aligned to your brand identity." },
      { title: "Data visualisation", description: "Charts, graphs, and metrics formatted for institutional readability." },
      { title: "Source file delivery", description: "PowerPoint, Keynote, and PDF exports included." },
    ],
    whoItIsFor: "Pre-seed to Series A founders preparing for investor meetings, accelerators, or grant applications.",
    summaryDeliverables: ["15-slide structured deck", "Data visualisation", "PowerPoint + Keynote + PDF exports"],
    faqs: [
      { question: "Do you provide copy/content writing?", answer: "We provide structure and guidance; founders supply the core content which we refine and arrange." },
      { question: "Can you include financial projections?", answer: "Yes, if you supply the underlying data we format it into investor-grade visualisations." },
    ],
    scopeSummary: "Institutional investor-present deck structured for narrative and metrics.",
  },
  {
    id: "performance-ads",
    slug: "performance-ads-acceleration",
    title: "Performance Ads Acceleration [Sample]",
    category: "Social Media & Marketing",
    categoryKey: "social-media-marketing",
    categoryGroup: "SOCIAL MEDIA & MARKETING",
    subtitle: "Set & Media Strategy",
    priceMode: "custom_quote",
    priceDisplay: "Custom quote",
    priceSubtitle: "Campaign dependent",
    deliveryWindow: "Campaign dependent",
    deliveryPillText: "Campaign dependent",
    isAvailable: false,
    problemItSolves:
      "Marketing spend is wasted on untargeted campaigns with no conversion measurement or creative testing framework.",
    whatYouGet:
      "High-converting multi-channel acquisition campaigns with creative testing, data-backed optimisation, and transparent reporting.",
    whatIsIncluded: [
      { title: "Channel strategy", description: "Recommended platform mix based on your audience profile and budget." },
      { title: "Creative production", description: "Ad copy, visual assets, and video creatives for all selected formats." },
      { title: "Campaign setup & launch", description: "Full technical setup including pixel, tracking, and audience targeting." },
      { title: "Performance reporting", description: "Weekly and monthly reports with ROAS, CPA, and conversion metrics." },
    ],
    whoItIsFor: "Businesses with a validated product seeking to scale acquisition through paid channels.",
    summaryDeliverables: ["Channel strategy document", "Creative asset library", "Campaign setup & management", "Monthly reporting"],
    faqs: [
      { question: "What ad spend budget is recommended?", answer: "We work with budgets from ₦500k/month upwards for meaningful performance data. Specifics are scoped in discovery." },
      { question: "Which platforms do you support?", answer: "Meta, Google, TikTok, LinkedIn, and Twitter/X depending on audience fit." },
    ],
    scopeSummary: "High-converting multi-channel acquisition funnels and creative testing.",
  },
];

/**
 * Get all services — with optional category filter.
 * Tries backend first, falls back to static data.
 */
export async function getServicesList(categoryKey?: string): Promise<ServiceDetail[]> {
  try {
    const res = await apiClient.get<{ data: ServiceDetail[] }>(
      `/services${categoryKey ? `?category=${encodeURIComponent(categoryKey)}` : ""}`
    );
    if (res?.data?.length) return res.data;
  } catch {
    // fallback
  }
  const data = SERVICES_DATA;
  if (categoryKey && categoryKey !== "all") {
    return data.filter((s) => s.categoryKey === categoryKey);
  }
  return data;
}

/**
 * Get single service by slug.
 */
export async function getServiceBySlug(slug: string): Promise<ServiceDetail | null> {
  try {
    const res = await apiClient.get<{ data: ServiceDetail }>(`/services/${encodeURIComponent(slug)}`);
    if (res?.data) return res.data;
  } catch {
    // fallback
  }
  return SERVICES_DATA.find((s) => s.slug === slug) ?? null;
}

/**
 * Return all unique categories from the catalogue for filter chips.
 */
export function getCatalogueCategories(): { label: string; key: string }[] {
  const seen = new Set<string>();
  const cats: { label: string; key: string }[] = [{ label: "All", key: "all" }];
  for (const s of SERVICES_DATA) {
    if (!seen.has(s.categoryKey)) {
      seen.add(s.categoryKey);
      cats.push({ label: s.category, key: s.categoryKey });
    }
  }
  return cats;
}
