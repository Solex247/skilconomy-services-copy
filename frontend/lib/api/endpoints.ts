/**
 * API Endpoints Catalog for Skilconomy Platform
 *
 * NOTE: The paths below reflect the planned Django REST / API v1 specification.
 * Endpoints are provisional and will be confirmed against the backend contract
 * as feature implementations progress.
 */

export const ENDPOINTS = {
  // Authentication & Session
  AUTH: {
    ME: "/auth/me",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
    INVITATION_VERIFY: "/auth/invitations/verify",
    SET_PASSWORD: "/auth/set-password",
  },

  // Services Experience
  SERVICES: {
    LIST: "/services",
    DETAIL: (slug: string) => `/services/${encodeURIComponent(slug)}`,
    QUOTATION_REQUEST: "/services/quotations",
  },

  // Training Experience
  TRAINING: {
    PROGRAMMES: "/training/programmes",
    PROGRAMME_DETAIL: (slug: string) => `/training/programmes/${encodeURIComponent(slug)}`,
    APPLICATION: "/training/applications",
  },

  // Client Portal & Dashboard
  DASHBOARD: {
    OVERVIEW: "/dashboard/overview",
    PROJECTS: "/dashboard/projects",
    INVOICES: "/dashboard/invoices",
  },
} as const;
