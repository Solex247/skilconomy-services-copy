/**
 * Training & Cohort Domain Types for Skilconomy Platform
 * Aligned with FE2-03 (Programme list/detail & cohort CTAs) and FE2-04 (Waitlist form).
 */

export type CohortState =
  | "applications_open"
  | "applications_closing"
  | "cohort_full"
  | "coming_soon"
  | "admissions_payment"
  | "in_progress"
  | "completed";

export interface CohortStateConfig {
  label: string;
  subLabel?: string;
  badgeClass: string;
  dotClass: string;
  ctaText: string;
  ctaHref: (slug: string) => string;
  isWaitlist: boolean;
  isOpen: boolean;
}

export interface CurriculumModule {
  title: string;
  description: string;
}

export interface ProgrammeFaq {
  question: string;
  answer: string;
}

export interface ProgrammeDetail {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  track: string;
  trackNumber: string;
  cohortId: string;
  intake: string;
  cohortState: CohortState;
  seatsStatusText?: string;
  description: string;
  overviewText: string;
  overviewSecondary?: string;
  curriculumSubtitle?: string;
  curriculumModules: CurriculumModule[];
  duration: string;
  format: string;
  tuition: string;
  entryRequirements: string;
  startDate: string;
  liaisonHub?: string;
  liaisonEmail?: string;
  bannerVisual: "strategic-growth" | "brand-strategy" | "engineering" | "product-systems";
  faqs: ProgrammeFaq[];
  relatedSlugs: string[];
}

export interface WaitlistSubmission {
  fullName: string;
  email: string;
  phone?: string;
  programmeSlug: string;
  programmeTitle: string;
  cohort: string;
  agreedToTerms: boolean;
  submittedAt?: string;
}

export interface WaitlistApiResponse {
  success: boolean;
  message: string;
  isDuplicate?: boolean;
  timestamp?: string;
}
