"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "./Container";
import { SkilconomyLogo } from "./SkilconomyLogo";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74V9.89H5.07v8.61h2.78z" />
    </svg>
  );
}

function XIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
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
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();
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

  return (
    <footer className="border-t border-slate-100 bg-white text-slate-600 mt-auto pt-16 pb-12 transition-colors">
      <Container>
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Column: Brand, Headquarters, Phone & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
              aria-label="Skilconomy Ltd Homepage"
            >
              <SkilconomyLogo className="h-8 w-8 text-[#0066FF] shrink-0" />
              <span className="text-xl font-bold tracking-tight text-[#0066FF]">
                Skilconomy Ltd
              </span>
            </Link>

            <p className="text-sm text-slate-500 leading-relaxed max-w-md">
              Building digital value through technology, practical skills and innovation. One connected ecosystem for digital builders.
            </p>

            {/* Corporate Headquarters */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800">
                <span className="text-[#0066FF] text-base leading-none">•</span>
                <span>CORPORATE HEADQUARTERS</span>
              </div>

              <div className="flex items-start gap-2.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Innovation Campus, Level 4 Tech Quarter, London &amp; Lagos Desks</span>
              </div>

              <div className="flex items-center gap-2.5 text-sm text-slate-600">
                <Phone className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                <span>+44 (0) 20 8144 9200 &nbsp;/&nbsp; +234 810 000 7545</span>
              </div>
            </div>

            {/* Social Connect Icons */}
            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                CONNECT:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://linkedin.com/company/skilconomy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg border border-slate-200 bg-slate-50/60 flex items-center justify-center text-slate-500 hover:text-[#0066FF] hover:border-[#0066FF]/40 hover:bg-blue-50/40 transition-all"
                  aria-label="Skilconomy on LinkedIn"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://x.com/skilconomy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg border border-slate-200 bg-slate-50/60 flex items-center justify-center text-slate-500 hover:text-[#0066FF] hover:border-[#0066FF]/40 hover:bg-blue-50/40 transition-all"
                  aria-label="Skilconomy on X"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://github.com/skilconomy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg border border-slate-200 bg-slate-50/60 flex items-center justify-center text-slate-500 hover:text-[#0066FF] hover:border-[#0066FF]/40 hover:bg-blue-50/40 transition-all"
                  aria-label="Skilconomy on GitHub"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://youtube.com/@skilconomy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-lg border border-slate-200 bg-slate-50/60 flex items-center justify-center text-slate-500 hover:text-[#0066FF] hover:border-[#0066FF]/40 hover:bg-blue-50/40 transition-all"
                  aria-label="Skilconomy on YouTube"
                >
                  <YoutubeIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Columns: Services, Training, Labs & Ventures, Company */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Services */}
            <div>
              <h4 className="text-sm font-semibold text-[#0066FF] mb-4">
                Services
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/services"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    All Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/pricing"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/consultation"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Request a consultation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Training */}
            <div>
              <h4 className="text-sm font-semibold text-[#0066FF] mb-4">
                Training
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/training"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Training overview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/training/programmes"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Programmes
                  </Link>
                </li>
              </ul>
            </div>

            {/* Labs & Ventures */}
            <div>
              <h4 className="text-sm font-semibold text-[#0066FF] mb-4">
                Labs &amp; Ventures
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/labs"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Labs projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/labs/skileman"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Skileman (flagship)
                  </Link>
                </li>
                <li>
                  {/* <Link
                    href="/labs/status"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Status Monitor
                  </Link> */}
                </li>
                <li>
                  <Link
                    href="/labs#portfolio"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Portfolio
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-[#0066FF] mb-4">
                Company
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/about"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Insights
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-slate-600 hover:text-[#0066FF] transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="mt-14 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Skilconomy Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-[#0066FF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#0066FF] transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/refund-policy"
              className="hover:text-[#0066FF] transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
