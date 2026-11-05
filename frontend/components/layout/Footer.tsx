
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";

import { Container } from "./Container";
import { SkilconomyLogo } from "./SkilconomyLogo";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74V9.89H5.07v8.61h2.78z" />
    </svg>
  );
}

function XIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function YoutubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

interface FooterLinkItem {
  label: string;
  href: string;
}

const SERVICES_LINKS: FooterLinkItem[] = [
  { label: "Explore services", href: "/services" },
  { label: "Client portfolio", href: "/services/portfolio" },
  { label: "Pricing", href: "/services/pricing" },

];

const TRAINING_LINKS: FooterLinkItem[] = [
  { label: "Training overview", href: "/training" },
  { label: "Programmes", href: "/training/programmes" },
  { label: "Student Login", href: "/login" },
];

const LABS_LINKS: FooterLinkItem[] = [
  { label: "Explore Labs", href: "/labs" },
  { label: "Skileman", href: "/skileman" },
];

const COMPANY_LINKS: FooterLinkItem[] = [
  { label: "About us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact us", href: "/contact" },
];

const LEGAL_LINKS: FooterLinkItem[] = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
  { label: "Refund policy", href: "/refund-policy" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/skilconomy",
    Icon: LinkedinIcon,
  },
  {
    label: "X",
    href: "https://x.com/skilconomy",
    Icon: XIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/skilconomy",
    Icon: GithubIcon,
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@skilconomy",
    Icon: YoutubeIcon,
  },
];

function FooterLink({
  item,
  active,
  onClick,
}: {
  item: FooterLinkItem;
  active: boolean;
  onClick: (href: string) => void;
}) {
  return (
    <li>
      <Link
        href={item.href}
        onClick={() => onClick(item.href)}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group inline-flex items-center gap-1 py-1 text-sm transition-colors duration-200",
          active
            ? "font-semibold text-[#0066FF]"
            : "text-slate-600 hover:text-[#0066FF]"
        )}
      >
        <span>{item.label}</span>
        {active && (
          <span className="h-1 w-1 rounded-full bg-[#0066FF]" />
        )}
      </Link>
    </li>
  );
}

function FooterLinkColumn({
  title,
  links,
  isLinkActive,
  onLinkClick,
}: {
  title: string;
  links: FooterLinkItem[];
  isLinkActive: (href: string) => boolean;
  onLinkClick: (href: string) => void;
}) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-semibold capitalize tracking text-blue-500">
        {title}
      </h3>

      <ul className="space-y-2">
        {links.map((item) => (
          <FooterLink
            key={item.label}
            item={item}
            active={isLinkActive(item.href)}
            onClick={onLinkClick}
          />
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = React.useState("");

  React.useEffect(() => {
    const updateHash = () => {
      setCurrentHash(window.location.hash);
    };

    updateHash();

    window.addEventListener("hashchange", updateHash);
    window.addEventListener("popstate", updateHash);

    return () => {
      window.removeEventListener("hashchange", updateHash);
      window.removeEventListener("popstate", updateHash);
    };
  }, [pathname]);

  const isLinkActive = (href: string) => {
    if (!pathname) return false;

    const [targetPath, targetHash] = href.split("#");

    if (targetHash) {
      return (
        pathname === targetPath &&
        currentHash === `#${targetHash}`
      );
    }

    if (
      (targetPath === "/services" && currentHash === "#pricing") ||
      (targetPath === "/labs" && currentHash === "#portfolio")
    ) {
      return false;
    }

    if (targetPath === "/training" || targetPath === "/labs") {
      return pathname === targetPath;
    }

    if (pathname === targetPath) {
      return true;
    }

    return (
      targetPath !== "/" &&
      pathname.startsWith(`${targetPath}/`)
    );
  };

  const handleLinkClick = (href: string) => {
    if (href.includes("#")) {
      setCurrentHash(href.substring(href.indexOf("#")));
    } else {
      setCurrentHash("");
    }
  };

  const isAuthRoute =
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/forgot-password/") ||
    pathname === "/reset-password" ||
    pathname.startsWith("/reset-password/") ||
    pathname === "/set-password" ||
    pathname.startsWith("/set-password/");

  if (isAuthRoute) return null;

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-slate-200/80 bg-white text-slate-600">
      {/* Subtle decorative background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-500/[0.04] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-cyan-500/[0.04] blur-3xl"
      />

      <Container className="relative">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid gap-14 py-16 md:py-20 lg:grid-cols-12 lg:gap-12"
        >
          {/* Brand and contact information */}
          <div className="space-y-7 lg:col-span-4">
            <Link
              href="/"
              onClick={() => handleLinkClick("/")}
              className="inline-flex items-center gap-0 rounded-full-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
              aria-label="Skilconomy Ltd homepage"
            >
              <SkilconomyLogo
                className="h-10 w-10 shrink-0 md:h-12 md:w-12"
                size={40}
              />

              <span className="text-xl font-bold tracking-tight text-[#0066FF] md:text-2xl">
                Skilconomy
                <span className="text-[#0066FF]">.</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-slate-500">
              Building digital value through technology, practical skills
              and innovation. One connected ecosystem for digital builders.
            </p>

            {/* Contact details */}
            <div className="space-y-4 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-bold capitalize trackingtext-slate-900">
                Contact
              </h3>

              <div className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#0066FF]"
                  aria-hidden="true"
                />
                <span>
                  Innovation Campus, Level 4 Tech Quarter, London &amp;
                  Lagos Desks
                </span>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#0066FF]"
                  aria-hidden="true"
                />
                <span>+44 (0) 20 8144 9200 / +234 810 000 7545</span>
              </div>


            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="mr-1 text-sm font-semibold capitalize tracking-wider text-slate-500">
                Follow us
              </span>

              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Skilconomy on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-[#0066FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8 lg:gap-x-6 mt-3">
            <FooterLinkColumn
              title="Services"
              links={SERVICES_LINKS}
              isLinkActive={isLinkActive}
              onLinkClick={handleLinkClick}
            />

            <FooterLinkColumn
              title="Training"
              links={TRAINING_LINKS}
              isLinkActive={isLinkActive}
              onLinkClick={handleLinkClick}
            />

            <FooterLinkColumn
              title="Labs & ventures"
              links={LABS_LINKS}
              isLinkActive={isLinkActive}
              onLinkClick={handleLinkClick}
            />

            <FooterLinkColumn
              title="Company"
              links={COMPANY_LINKS}
              isLinkActive={isLinkActive}
              onLinkClick={handleLinkClick}
            />
          </div>
        </motion.div>

        {/* Bottom legal bar */}
        <div className="flex flex-col gap-5 border-t border-slate-200 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-5 text-slate-500">
            © {new Date().getFullYear()} Skilconomy Ltd. All rights reserved.
          </p>

          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {LEGAL_LINKS.map((item) => {
              const active = isLinkActive(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => handleLinkClick(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm transition-colors duration-200",
                    active
                      ? "font-semibold text-[#0066FF]"
                      : "text-slate-500 hover:text-[#0066FF]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
