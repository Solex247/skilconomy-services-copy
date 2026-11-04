/**
 * Skileman Flagship Initiative Configuration
 * 
 * Centralizes content, operational status flags, and presentation rules
 * for the Skileman Story page (skilconomy.com/skileman).
 *
 * GOVERNANCE RULES:
 * - The vision statement is strictly an aspiration, not an operational claim.
 * - Status must NEVER be set to "live" without explicit executive / management sign-off.
 * - Missing or pending copy is explicitly marked with [PENDING: ...] markers.
 * - No unapproved dates, user counts, launch windows, or metrics are permitted.
 */

export type SkilemanStatusVariant = "under_exploration" | "coming_soon" | "live";

export interface SkilemanConfig {
  /**
   * Operational status variant.
   * Default: "under_exploration" (Variant A).
   * Variant B ("live") requires management approval and an official live URL.
   */
  status: SkilemanStatusVariant;
  
  /**
   * Status badge label displayed across headers and metadata.
   */
  statusBadgeLabel: string;
  
  /**
   * Official destination URL when status === "live".
   * Must remain null until official launch destination is approved.
   */
  liveUrl: string | null;

  /**
   * Aspirational vision statement.
   */
  visionStatement: string;

  /**
   * Supporting headline copy.
   */
  supportingCopy: string;

  /**
   * Toggle to display the optional Founder Vision Video section.
   * In development, displays a clearly marked placeholder.
   * Can be set to false in production until media is authorized.
   */
  showVideoSection: boolean;

  /**
   * Toggle to display the optional 4-milestone roadmap.
   * Set to false if roadmap remains unapproved for production release.
   */
  showRoadmap: boolean;

  /**
   * Toggle for the founder portrait block.
   */
  showFounderPortrait: boolean;

  /**
   * Contact destination for inquiries.
   */
  contactHref: string;

  /**
   * Labs exploration destination.
   */
  labsHref: string;
}

export const SKILEMAN_CONFIG: SkilemanConfig = {
  // Default to Variant A (non-live development placeholder)
  status: "coming_soon",
  statusBadgeLabel: "Coming Soon — Active Exploration",
  liveUrl: null, // Only set to an approved external URL when status is "live"
  visionStatement: "Empowering 3 Billion Skilled People. Training 1 Billion More.",
  supportingCopy: "[PENDING: approved supporting statement]",
  showVideoSection: true, // Visible with clear preview/placeholder indicator
  showRoadmap: true,      // Visible with unapproved-content safeguards
  showFounderPortrait: true,
  contactHref: "/contact?subject=Skileman%20Inquiry",
  labsHref: "/labs",
};

export interface ProblemTheme {
  id: string;
  title: string;
  description: string;
  themeCategory: string;
}

export const SKILEMAN_PROBLEM_AREAS: ProblemTheme[] = [
  {
    id: "discovery",
    themeCategory: "Skilled People & Discovery",
    title: "Skilled people and professional discovery",
    description:
      "Talented professionals across emerging and high-growth markets often lack standardized, verifiable channels to showcase verified competencies directly to global opportunities without artificial intermediary barriers.",
  },
  {
    id: "access",
    themeCategory: "Businesses & Talent Access",
    title: "Businesses and access to suitable talent",
    description:
      "Modern enterprises spend excessive operational cycles filtering unverified resumes and fragmented credentials, struggling to rapidly identify proven capability matched to immediate commercial delivery requirements.",
  },
  {
    id: "disconnected-systems",
    themeCategory: "Learning & Employment",
    title: "Learning, employment, and disconnected systems",
    description:
      "Traditional higher education, vocational training, and active employment pipelines operate in isolated silos, leaving significant friction between skill acquisition and practical economic impact.",
  },
];

export interface ProductArea {
  id: string;
  name: string;
  category: string;
  badge: "Planned";
  description: string;
}

export const SKILEMAN_PRODUCT_AREAS: ProductArea[] = [
  {
    id: "booking",
    name: "Booking",
    category: "Engagement & Scheduling",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "skillearn",
    name: "SkilLearn",
    category: "Skill Acquisition",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "employment",
    name: "Employment",
    category: "Career Pathways",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "live-contracts",
    name: "Live Contracts",
    category: "Commercial Infrastructure",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "communities",
    name: "Communities",
    category: "Peer Ecosystems",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "social",
    name: "Social",
    category: "Network & Interactions",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "commerce",
    name: "Commerce",
    category: "Digital Exchange",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "advertising",
    name: "Advertising",
    category: "Ecosystem Reach",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
  {
    id: "professional-discovery",
    name: "Professional Discovery",
    category: "Competency Mapping",
    badge: "Planned",
    description: "[PENDING: approved description]",
  },
];

export interface RoadmapMilestone {
  number: number;
  label: string;
  statusText: string;
  detail: string;
}

export const SKILEMAN_ROADMAP: RoadmapMilestone[] = [
  {
    number: 1,
    label: "Milestone 1",
    statusText: "[PENDING]",
    detail: "Conceptual architecture, governance framework, and ecosystem stakeholder alignment.",
  },
  {
    number: 2,
    label: "Milestone 2",
    statusText: "[PENDING]",
    detail: "Prototype validation, pilot competency benchmarks, and ecosystem sandbox testing.",
  },
  {
    number: 3,
    label: "Milestone 3",
    statusText: "[PENDING]",
    detail: "Infrastructure deployment, institutional training network pilots, and preliminary partner integration.",
  },
  {
    number: 4,
    label: "Milestone 4",
    statusText: "[PENDING]",
    detail: "Federated talent discovery, enterprise service routing, and decentralized workforce integration.",
  },
];
