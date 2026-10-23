import Link from "next/link";
import { Container } from "./Container";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Globe, Layers, GraduationCap } from "lucide-react";
import { resolveScopedPath } from "@/lib/host-routing";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] mt-auto">
      <Container>
        <div className="py-12 md:py-16 grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--brand-primary)] text-white font-bold text-sm">
                S
              </div>
              <span className="font-extrabold tracking-tight">SKILCONOMY</span>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              Unified digital business platform operating enterprise engineering services, industry training programmes, and applied innovation labs from a single frontend infrastructure.
            </p>
            <div className="pt-2">
              <Badge variant="outline" className="text-[11px] gap-1.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Multi-Host Architecture Active
              </Badge>
            </div>
          </div>

          {/* Services Touchpoint */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-[var(--brand-primary)]" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
                Services Hub
              </h4>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              services.skilconomy.com
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={resolveScopedPath("services", "/services")}
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Overview & Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href={resolveScopedPath("services", "/services/software-engineering")}
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Software Engineering
                </Link>
              </li>
              <li>
                <Link
                  href={resolveScopedPath("services", "/services/cloud-solutions")}
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Cloud & Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          {/* Training Touchpoint */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
                Training Academy
              </h4>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              training.skilconomy.com
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={resolveScopedPath("training", "/training")}
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Academy Overview
                </Link>
              </li>
              <li>
                <Link
                  href={resolveScopedPath("training", "/training/programmes")}
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  All Programmes
                </Link>
              </li>
              <li>
                <Link
                  href={resolveScopedPath("training", "/training/programmes/full-stack-engineering")}
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Full-Stack Cohort
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate & Labs Touchpoint */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-[var(--brand-primary)]" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
                Corporate & Labs
              </h4>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              skilconomy.com
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={resolveScopedPath("corporate", "/")}
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Platform Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Client & Student Portal
                </Link>
              </li>
              <li className="text-xs text-[var(--muted-foreground)]">
                Skilconomy Labs: Integrated Phase 1
              </li>
            </ul>
          </div>
        </div>

        <Separator />

        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--muted-foreground)]">
          <p>© {currentYear} Skilconomy Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Corporate • Services • Training</span>
            <span>Single Frontend Architecture</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
