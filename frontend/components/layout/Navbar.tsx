"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SkilconomyLogo } from "./SkilconomyLogo";
import {
  resolveHostScope,
  resolveScopedPath,
  type DomainScope,
} from "@/lib/host-routing";
import { cn } from "@/lib/utils/cn";

interface NavItem {
  label: string;
  href: string;
  scope?: DomainScope;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", scope: "corporate" },
  { label: "Services", href: "/services", scope: "services" },
  { label: "Training", href: "/training", scope: "training" },
  { label: "Labs", href: "/labs", scope: "corporate" },
  { label: "About", href: "/about", scope: "corporate" },
  { label: "Insights", href: "/insights", scope: "corporate" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeScope, setActiveScope] = React.useState<DomainScope>("corporate");
  const [visible, setVisible] = React.useState(true);
  const lastScrollY = React.useRef(0);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  // ── Scroll detection: hide on down, reveal on up ──────────────────────────
  React.useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY < 80) {
        // Always show near the very top
        setVisible(true);
      } else if (delta > 6) {
        // Scrolling DOWN — hide
        setVisible(false);
        setMobileMenuOpen(false);
      } else if (delta < -4) {
        // Scrolling UP — reveal
        setVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Scope detection ───────────────────────────────────────────────────────
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const hostname = window.location.hostname;
      const scopeParam = searchParams.get("scope");
      let scope = resolveHostScope(hostname, scopeParam);

      if (scope === "corporate" && !hostname.includes(".")) {
        if (pathname.startsWith("/services")) scope = "services";
        else if (pathname.startsWith("/training")) scope = "training";
      }

      setActiveScope(scope);
    }
  }, [pathname, searchParams]);

  // ── Close mobile menu on route change ────────────────────────────────────
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // ── Hide Navbar on authentication screens (Phase 1 spec: no full navigation) ──
  const isAuthRoute =
    pathname === "/login" ||
    pathname.startsWith("/login") ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/forgot-password") ||
    pathname === "/reset-password" ||
    pathname.startsWith("/reset-password") ||
    pathname === "/set-password" ||
    pathname.startsWith("/set-password");

  if (isAuthRoute) {
    return null;
  }

  const isLinkActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(item.href);
  };

  const getHref = (item: NavItem) =>
    resolveScopedPath(item.scope || "corporate", item.href, activeScope);

  // ── Style constants — always frosted white ───────────────────────────────
  const pillClass = "bg-white backdrop-blur-2xl border border-white/70 shadow-xl shadow-blue-950/10";
  const logoTextClass = "text-[#0066FF]";
  const linkClass = "text-[#0066FF]/80 hover:text-[#0066FF]";
  const activeLinkClass = "text-[#0066FF] font-semibold after:bg-[#0066FF]";
  const loginClass = "text-[#0066FF] hover:opacity-80";
  const ctaClass = "bg-[#0066FF] hover:bg-[#0052cc] border-transparent text-white";
  const mobileToggleClass = "text-[#0066FF] hover:bg-blue-50";
  const mobileMenuBg = "bg-white/90 backdrop-blur-2xl border border-slate-100 shadow-2xl";
  const mobileLinkActive = "bg-blue-50 text-[#0066FF] font-semibold";
  const mobileLinkInactive = "text-[#0066FF]/80 hover:bg-slate-50 hover:text-[#0066FF]";
  const mobileDivider = "border-slate-100";
  const mobileLoginClass = "text-[#0066FF] hover:opacity-80";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5",
        // slide transition — transform + opacity for a smooth reveal/hide
        "transition-all duration-300 ease-in-out will-change-transform",
        visible
          ? "translate-y-0 opacity-100"
          : "-translate-y-[110%] opacity-0 pointer-events-none"
      )}
    >
      {/* ── Floating Glass Pill ─────────────────────────────────────────── */}
      <div
        className={cn(
          "max-w-[1240px] mx-auto w-full rounded-full px-3 lg:px-5 sm:px-5 py-1 md:py-1.5 lg:py-2",
          "flex items-center justify-between gap-4",
          "transition-all duration-300 ease-in-out",
          pillClass
        )}
      >
        {/* Brand Identity */}
        <Link
          href="/"
          className="flex items-center  rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 shrink-0 "
          aria-label="Skilconomy Ltd Homepage"
        >
          <SkilconomyLogo className=" h-9 w-9 md:h-12 md:w-12 shrink-0" size={32} />
          <span
            className={cn(
              "text-[16px] sm:text-[18px] md:text-[20px] lg:text-lg font-bold tracking-tight transition-colors duration-300",
              logoTextClass
            )}
          >
            Skilconomy Ltd
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-5 lg:gap-7"
          aria-label="Global Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isLinkActive(item);
            return (
              <Link
                key={item.label}
                href={getHref(item)}
                className={cn(
                  "text-[14px] font-medium transition-all duration-200 relative py-1",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm",
                  "after:absolute after:bottom-[-5px] after:left-0 after:right-0 after:h-[2px] after:rounded-full after:transition-all after:duration-200",
                  active
                    ? cn(activeLinkClass, "after:opacity-100 after:scale-x-100")
                    : cn(linkClass, "after:opacity-0 after:scale-x-0")
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link
            href="/dashboard"
            className={cn(
              "text-[14px] font-medium transition-all duration-200 px-1 py-1",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm",
              loginClass
            )}
          >
            Login
          </Link>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/contact"
              className={cn(
                "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold",
                "shadow-sm transition-all duration-200 hover:shadow-md",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-1",
                ctaClass
              )}
            >
              <span>Request Consultation </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden">
          <button
            type="button"
            className={cn(
              "inline-flex items-center justify-center rounded-full p-2 transition-colors duration-200",
              "focus:outline-none focus:ring-2 focus:ring-white/60 cursor-pointer",
              mobileToggleClass
            )}
            aria-controls="mobile-menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="sr-only">Toggle navigation menu</span>
            {mobileMenuOpen ? (
              <X className="block h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="block h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "md:hidden max-w-[1240px] mx-auto mt-2 rounded-3xl p-5 space-y-4",
              mobileMenuBg
            )}
            id="mobile-menu"
          >
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isLinkActive(item);
                return (
                  <Link
                    key={item.label}
                    href={getHref(item)}
                    className={cn(
                      "block px-4 py-2.5 rounded-xl text-base font-medium transition-colors duration-150",
                      active ? mobileLinkActive : mobileLinkInactive
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className={cn("pt-3 border-t space-y-3 px-2", mobileDivider)}>
              <Link
                href="/dashboard"
                className={cn(
                  "block w-full py-2.5 text-center text-sm font-semibold transition-opacity hover:opacity-80",
                  mobileLoginClass
                )}
              >
                Login
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "group flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold shadow-sm transition-all",
                  ctaClass
                )}
              >
                <span>Request a Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
