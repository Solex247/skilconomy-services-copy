/**
 * Shared Domain Types for Skilconomy Digital Platform
 */

export * from "./api";

/**
 * Service Offering Model (Provisional for Services experience)
 */
export interface ServiceOffering {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription?: string;
  features?: string[];
  deliverables?: string[];
  isAvailable: boolean;
}

/**
 * Training Programme Model (Provisional for Training experience)
 */
export interface TrainingProgramme {
  id: string;
  slug: string;
  title: string;
  duration: string;
  format: "cohort" | "self-paced" | "hybrid";
  level: "Foundational" | "Intermediate" | "Advanced";
  shortDescription: string;
  overview?: string;
  curriculumHighlights?: string[];
  prerequisites?: string[];
  status: "open" | "upcoming" | "closed";
}

/**
 * User & Account Session Foundation (compatible with email verification flow)
 */
export interface UserProfile {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: "student" | "client" | "staff" | "admin";
  isEmailVerified: boolean;
  createdAt: string;
}

export interface AuthSession {
  user: UserProfile | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
