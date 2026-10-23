"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown, Layers, GraduationCap, Globe, Check } from "lucide-react";
import { Container } from "./Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SCOPE_CONFIGS,
  resolveHostScope,
  resolveScopedPath,
  type DomainScope,
} from "@/lib/host-routing";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeScope, setActiveScope] = React.useState<DomainScope>("corporate");
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Detect active scope from browser hostname, search parameters, or pathname
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const hostname = window.location.hostname;
      const scopeParam = searchParams.get("scope");
      let scope = resolveHostScope(hostname, scopeParam);

      // If on standard localhost/IP without subdomain, infer scope from pathname
      if (scope === "corporate" && !hostname.includes(".")) {
        if (pathname.startsWith("/services")) {
          scope = "services";
        } else if (pathname.startsWith("/training")) {
          scope = "training";
        }
      }

      setActiveScope(scope);
    }
  }, [pathname, searchParams]);

  // Close mobile menu on navigation
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const currentConfig = SCOPE_CONFIGS[activeScope];

  const getScopeIcon = (scope: DomainScope) => {
    switch (scope) {
      case "services":
        return <Layers className="h-4 w-4 text-[var(--brand-primary)]" />;
      case "training":
        return <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
      case "corporate":
      default:
        return <Globe className="h-4 w-4 text-[var(--brand-primary)]" />;
    }
  };

  const isActive = (href: string) => {
    if (href === "/" || href === "/services" || href === "/training") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md transition-all">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Identity & Ecosystem Switcher */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold tracking-tight text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
              aria-label="Skilconomy Platform Homepage"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--brand-primary)] text-white shadow-sm font-black text-lg">
                S
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-tight leading-tight">
                  SKILCONOMY
                </span>
                <span className="text-[10px] uppercase font-semibold text-[var(--muted-foreground)] tracking-wider">
                  Digital Platform
                </span>
              </div>
            </Link>

            {/* Experience Dropdown Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-hover)] transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {getScopeIcon(activeScope)}
                  <span className="font-semibold">{currentConfig.badgeLabel}</span>
                  <ChevronDown className="h-3 w-3 text-[var(--muted-foreground)] opacity-70" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel className="text-xs text-[var(--muted-foreground)] font-normal">
                  Switch Ecosystem Hub
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                  <Link
                    href={resolveScopedPath("corporate", "/", activeScope)}
                    className="flex items-center justify-between w-full cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-[var(--brand-primary)]" />
                      <div>
                        <div className="font-medium text-xs">Skilconomy Platform</div>
                        <div className="text-[10px] text-[var(--muted-foreground)]">skilconomy.com</div>
                      </div>
                    </div>
                    {activeScope === "corporate" && <Check className="h-3.5 w-3.5 text-[var(--brand-primary)]" />}
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    href={resolveScopedPath("services", "/services", activeScope)}
                    className="flex items-center justify-between w-full cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[var(--brand-primary)]" />
                      <div>
                        <div className="font-medium text-xs">Services Hub</div>
                        <div className="text-[10px] text-[var(--muted-foreground)]">services.skilconomy.com</div>
                      </div>
                    </div>
                    {activeScope === "services" && <Check className="h-3.5 w-3.5 text-[var(--brand-primary)]" />}
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    href={resolveScopedPath("training", "/training", activeScope)}
                    className="flex items-center justify-between w-full cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <div className="font-medium text-xs">Training Academy</div>
                        <div className="text-[10px] text-[var(--muted-foreground)]">training.skilconomy.com</div>
                      </div>
                    </div>
                    {activeScope === "training" && <Check className="h-3.5 w-3.5 text-emerald-500" />}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Desktop Navigation Links (Contextual to Scope) */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Scope Navigation"
          >
            {currentConfig.navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "text-[var(--brand-primary)] bg-[var(--accent)] font-semibold"
                      : "text-[var(--muted-foreground)]"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Quick Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            {activeScope !== "services" && (
              <Button variant="outline" size="sm" asChild>
                <Link href={resolveScopedPath("services", "/services", activeScope)}>
                  Services
                </Link>
              </Button>
            )}
            {activeScope !== "training" && (
              <Button size="sm" asChild>
                <Link href={resolveScopedPath("training", "/training", activeScope)}>
                  Academy
                  <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </Button>
            )}
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Portal</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-[var(--muted-foreground)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-ring cursor-pointer"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span className="sr-only">Open navigation menu</span>
              {mobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[var(--border)] py-4 sm:hidden animate-in fade-in-0 duration-200" id="mobile-menu">
            {/* Active Scope Pill */}
            <div className="px-3 pb-3 flex items-center justify-between">
              <span className="text-xs text-[var(--muted-foreground)]">Active Hub</span>
              <Badge variant="accent" className="gap-1 text-xs">
                {getScopeIcon(activeScope)}
                {currentConfig.badgeLabel}
              </Badge>
            </div>

            {/* Contextual Navigation Items */}
            <div className="space-y-1 pb-3">
              {currentConfig.navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "block rounded-md px-3 py-2 text-base font-medium transition-colors",
                      active
                        ? "bg-[var(--accent)] text-[var(--brand-primary)] font-semibold"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Ecosystem Switching on Mobile */}
            <div className="pt-3 border-t border-[var(--border)] space-y-2">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                Switch Platform Touchpoint
              </p>
              <div className="grid grid-cols-3 gap-2 px-3 pt-1">
                <Button
                  variant={activeScope === "corporate" ? "default" : "outline"}
                  size="sm"
                  asChild
                  className="w-full text-xs"
                >
                  <Link href={resolveScopedPath("corporate", "/", activeScope)}>
                    Platform
                  </Link>
                </Button>
                <Button
                  variant={activeScope === "services" ? "default" : "outline"}
                  size="sm"
                  asChild
                  className="w-full text-xs"
                >
                  <Link href={resolveScopedPath("services", "/services", activeScope)}>
                    Services
                  </Link>
                </Button>
                <Button
                  variant={activeScope === "training" ? "default" : "outline"}
                  size="sm"
                  asChild
                  className="w-full text-xs"
                >
                  <Link href={resolveScopedPath("training", "/training", activeScope)}>
                    Academy
                  </Link>
                </Button>
              </div>

              <div className="pt-2 px-3">
                <Button variant="secondary" asChild className="w-full justify-center text-sm">
                  <Link href="/dashboard">Enter Client & Student Portal</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
