/**
 * Host-Based Routing Architecture & Configuration
 *
 * Centralizes host resolution, route mapping, and cross-experience navigation
 * for Skilconomy (Corporate/Labs, Services, and Training).
 *
 * Intended Production Mapping:
 * - skilconomy.com / www.skilconomy.com -> Corporate experience (root: /) & Labs (/labs)
 * - services.skilconomy.com             -> Services experience (root: /services)
 * - training.skilconomy.com             -> Training experience (root: /training)
 *
 * Staging Mapping:
 * - staging.skilconomy.com              -> Corporate experience
 * - services.staging.skilconomy.com     -> Services experience
 * - training.staging.skilconomy.com     -> Training experience
 *
 * Local Development:
 * - Path-based: http://localhost:3000/services, http://localhost:3000/training
 * - Subdomain: http://services.localhost:3000/, http://training.localhost:3000/
 * - Query Override: ?scope=services, ?scope=training, ?scope=corporate
 */

export type DomainScope = "corporate" | "services" | "training";

export interface ScopeConfig {
  scope: DomainScope;
  label: string;
  badgeLabel: string;
  productionDomain: string;
  stagingDomain: string;
  basePath: string;
  description: string;
  navItems: { label: string; href: string }[];
}

export const SCOPE_CONFIGS: Record<DomainScope, ScopeConfig> = {
  corporate: {
    scope: "corporate",
    label: "Skilconomy Platform",
    badgeLabel: "Corporate & Labs",
    productionDomain: "skilconomy.com",
    stagingDomain: "staging.skilconomy.com",
    basePath: "/",
    description: "Digital business platform, corporate overview, and Skilconomy Labs",
    navItems: [
      { label: "Overview", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Training", href: "/training" },
      { label: "Client Portal", href: "/dashboard" },
    ],
  },
  services: {
    scope: "services",
    label: "Skilconomy Services",
    badgeLabel: "Services Hub",
    productionDomain: "services.skilconomy.com",
    stagingDomain: "services.staging.skilconomy.com",
    basePath: "/services",
    description: "B2B client portal, quotations, digital project delivery, and services marketplace",
    navItems: [
      { label: "Services Hub", href: "/services" },
      { label: "Software Engineering", href: "/services/software-engineering" },
      { label: "Cloud & DevOps", href: "/services/cloud-solutions" },
      { label: "Client Portal", href: "/dashboard" },
    ],
  },
  training: {
    scope: "training",
    label: "Skilconomy Academy",
    badgeLabel: "Training Academy",
    productionDomain: "training.skilconomy.com",
    stagingDomain: "training.staging.skilconomy.com",
    basePath: "/training",
    description: "Industry-aligned tech programmes, practical skills, and talent acceleration",
    navItems: [
      { label: "Academy Overview", href: "/training" },
      { label: "All Programmes", href: "/training/programmes" },
      { label: "Full-Stack Cohort", href: "/training/programmes/full-stack-engineering" },
      { label: "Student Portal", href: "/dashboard" },
    ],
  },
};

/**
 * Resolves the application scope based on incoming host and optional search params.
 * Supports production, staging, localhost subdomains, and dev query overrides.
 */
export function resolveHostScope(
  hostname?: string | null,
  scopeParam?: string | null
): DomainScope {
  // 1. Explicit query param override (useful for quick local testing/preview)
  if (scopeParam) {
    const normalized = scopeParam.toLowerCase().trim();
    if (normalized === "services" || normalized === "training" || normalized === "corporate") {
      return normalized as DomainScope;
    }
  }

  if (!hostname) return "corporate";

  const cleanHost = hostname.split(":")[0].toLowerCase().trim();

  // 2. Services subdomains: services.skilconomy.com, services.staging.skilconomy.com, services.localhost
  if (
    cleanHost === "services.skilconomy.com" ||
    cleanHost.startsWith("services.") ||
    cleanHost === "services-staging.skilconomy.com"
  ) {
    return "services";
  }

  // 3. Training subdomains: training.skilconomy.com, training.staging.skilconomy.com, training.localhost
  if (
    cleanHost === "training.skilconomy.com" ||
    cleanHost.startsWith("training.") ||
    cleanHost === "training-staging.skilconomy.com"
  ) {
    return "training";
  }

  // 4. Fallback to corporate for skilconomy.com, localhost, IPs, and unmapped hosts
  return "corporate";
}

/**
 * Generates an appropriate navigation link considering environment and active scope.
 */
export function resolveScopedPath(
  targetScope: DomainScope,
  path: string = "",
  currentScope?: DomainScope
): string {
  const config = SCOPE_CONFIGS[targetScope];
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  // In local development: use relative path or local subdomain
  if (process.env.NODE_ENV !== "production") {
    // If staying in the same scope, return normalized path
    if (currentScope === targetScope) {
      return normalizedPath;
    }

    if (targetScope === "corporate") {
      return normalizedPath === "/services" || normalizedPath === "/training"
        ? normalizedPath
        : "/";
    }

    if (normalizedPath === "/") return config.basePath;
    if (normalizedPath.startsWith(config.basePath)) return normalizedPath;
    return `${config.basePath}${normalizedPath}`;
  }

  // In production: if targeting another domain, return full absolute URL
  if (currentScope && currentScope !== targetScope) {
    return `https://${config.productionDomain}${normalizedPath}`;
  }

  // In production within same domain, keep relative URL
  return normalizedPath;
}

/**
 * Calculates internal rewrite path for middleware given scope and incoming pathname.
 */
export function getRewritePath(scope: DomainScope, pathname: string): string | null {
  // Never rewrite static assets or Next internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return null;
  }

  // Shared routes remain unwritten (same pages work on skilconomy.com, services. and training.)
  const isSharedAuthRoute =
    pathname === "/login" ||
    pathname.startsWith("/login") ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/forgot-password") ||
    pathname === "/reset-password" ||
    pathname.startsWith("/reset-password") ||
    pathname === "/set-password" ||
    pathname.startsWith("/set-password");

  if (
    isSharedAuthRoute ||
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard")
  ) {
    return null;
  }

  if (scope === "services") {
    // If already on /services, do not prepend again
    if (pathname.startsWith("/services")) return null;
    if (pathname === "/") return "/services";
    return `/services${pathname}`;
  }

  if (scope === "training") {
    // If already on /training, do not prepend again
    if (pathname.startsWith("/training")) return null;
    if (pathname === "/") return "/training";
    return `/training${pathname}`;
  }

  return null;
}
