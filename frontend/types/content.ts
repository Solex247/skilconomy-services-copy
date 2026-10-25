/**
 * Content API Domain Types for Corporate and Labs Experiences
 */

export type LabsStatus = "Active" | "Incubation" | "Prototyping" | "Research" | "Flagship";

export interface LabsProject {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Venture" | "Research" | "Product" | "Flagship";
  status: LabsStatus;
  statusColor?: string;
  statusDot?: string;
  description: string;
  actionText: string;
  href: string;
  metrics?: { label: string; value: string }[];
  updatedAt?: string;
}

export interface LabsContent {
  title: string;
  tagline: string;
  description: string;
  methodology: {
    step: string;
    title: string;
    description: string;
  }[];
  ventures: LabsProject[];
  flagship: {
    title: string;
    tagline: string;
    description: string;
    status: LabsStatus;
    metrics: { label: string; value: string }[];
  };
}

export interface CorporateContent {
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: { text: string; href: string };
    ctaSecondary: { text: string; href: string };
  };
  pillars: {
    id: string;
    title: string;
    description: string;
    href: string;
  }[];
  stats: {
    label: string;
    value: string;
  }[];
  assurance: {
    title: string;
    points: string[];
  };
}
