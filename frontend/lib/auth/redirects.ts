import type { UserRole } from "./types";

/**
 * Validates a "next" redirect parameter to prevent open-redirect vulnerabilities.
 *
 * Rules:
 * - Accept next ONLY if it is a relative path starting with a single "/" (and not "//")
 * - OR an absolute URL on a skilconomy.com host (or localhost in development).
 * - Reject any javascript:, data:, or foreign origins.
 */
export function validateNextUrl(next: string | null | undefined): string | null {
  if (!next) return null;
  const trimmed = next.trim();
  if (!trimmed) return null;

  // Relative path validation: must start with "/" but NOT "//" or "/\" (avoid protocol-relative open redirect)
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.startsWith("/\\")) {
    return trimmed;
  }

  // Absolute URL validation
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }

    const hostname = parsed.hostname.toLowerCase();

    // In local development, permit localhost/127.0.0.1
    if (process.env.NODE_ENV !== "production") {
      if (
        hostname === "localhost" ||
        hostname.endsWith(".localhost") ||
        hostname === "127.0.0.1"
      ) {
        return trimmed;
      }
    }

    // In all environments, allow skilconomy.com and its subdomains
    if (hostname === "skilconomy.com" || hostname.endsWith(".skilconomy.com")) {
      return trimmed;
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Calculates the destination URL after successful authentication based on user role and next param.
 *
 * Requirements:
 * - student goes to https://training.skilconomy.com/dashboard
 * - admin, finance, training_manager and staff go to https://admin.skilconomy.com/
 * - If a valid next is present, use it.
 */
export function getPostLoginRedirect(
  role: UserRole | string | undefined,
  nextParam?: string | null
): string {
  const safeNext = validateNextUrl(nextParam);
  if (safeNext) {
    return safeNext;
  }

  const isLocal =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname.endsWith(".localhost") ||
      window.location.hostname === "127.0.0.1");

  if (role === "student") {
    // In local development, fallback gracefully to path-based /dashboard if desired, or training subdomain
    return isLocal ? "/dashboard" : "https://training.skilconomy.com/dashboard";
  }

  // admin, finance, training_manager, staff
  return isLocal ? "/dashboard" : "https://admin.skilconomy.com/";
}

/**
 * Access Denied redirect resolution
 */
export function getForbiddenRedirect(role: UserRole | string | null | undefined): {
  label: string;
  href: string;
} {
  if (role === "student") {
    return {
      label: "Go to my dashboard",
      href: "/dashboard",
    };
  }
  return {
    label: "Go to home",
    href: "/",
  };
}
