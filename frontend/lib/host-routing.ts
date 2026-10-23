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
 * Local Development:
 * - All routes are accessible via normal localhost paths (/services, /training, /dashboard)
 * - No mandatory host aliasing or DNS overrides required.
 */

export type DomainScope = "corporate" | "services" | "training";

export interface ScopeConfig {
  scope: DomainScope;
  label: string;
  productionDomain: string;
  basePath: string;
  description: string;
}

export const SCOPE_CONFIGS: Record<DomainScope, ScopeConfig> = {
  corporate: {
    scope: "corporate",
    label: "Skilconomy",
    productionDomain: "skilconomy.com",
    basePath: "/",
    description: "Digital business platform, corporate overview, and Skilconomy Labs",
  },
  services: {
    scope: "services",
    label: "Skilconomy Services",
    productionDomain: "services.skilconomy.com",
    basePath: "/services",
    description: "B2B client portal, quotations, digital project delivery, and services marketplace",
  },
  training: {
    scope: "training",
    label: "Skilconomy Training",
    productionDomain: "training.skilconomy.com",
    basePath: "/training",
    description: "Industry-aligned tech programmes, practical skills, and talent acceleration",
  },
};

/**
 * Resolves the application scope based on a incoming hostname.
 * Falls back safely to 'corporate' for localhost and unmatched hosts.
 */
export function resolveHostScope(hostname?: string | null): DomainScope {
  if (!hostname) return "corporate";

  const cleanHost = hostname.split(":")[0].toLowerCase().trim();

  if (cleanHost.startsWith("services.")) {
    return "services";
  }

  if (cleanHost.startsWith("training.")) {
    return "training";
  }

  return "corporate";
}

/**
 * Generates an appropriate navigation link considering environment and active scope.
 */
export function resolveScopedPath(
  targetScope: DomainScope,
  path: string = ""
): string {
  const config = SCOPE_CONFIGS[targetScope];
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  // In local development or staging without multi-domain DNS, return path-based URLs
  if (process.env.NODE_ENV !== "production") {
    if (targetScope === "corporate") return normalizedPath;
    if (normalizedPath === "/") return config.basePath;
    return `${config.basePath}${normalizedPath}`;
  }

  // In production with custom domain setup, return absolute URL if switching domains
  return `https://${config.productionDomain}${normalizedPath}`;
}
