import Link from "next/link";
import { Container } from "./Container";
import { Separator } from "@/components/ui/separator";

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
              Operating our digital business platform — digital services, client portal, industry training programmes, and growth infrastructure.
            </p>
          </div>

          {/* Services Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Overview & Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cloud-solutions"
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Cloud & Infrastructure
                </Link>
              </li>
              <li>
                <Link
                  href="/services/software-engineering"
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Software Engineering
                </Link>
              </li>
            </ul>
          </div>

          {/* Training Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
              Training
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/training"
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Training Academy
                </Link>
              </li>
              <li>
                <Link
                  href="/training/programmes"
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  All Programmes
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-[var(--muted-foreground)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate / Platform Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
              Platform & Legal
            </h4>
            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
              <li>Corporate Website: skilconomy.com</li>
              <li>Services Hub: services.skilconomy.com</li>
              <li>Academy: training.skilconomy.com</li>
              <li>Skilconomy Labs: Integrated Phase 1</li>
            </ul>
          </div>
        </div>

        <Separator />

        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--muted-foreground)]">
          <p>© {currentYear} Skilconomy Ltd. All rights reserved.</p>
          <p>Production Frontend Foundation • Phase 1 MVP</p>
        </div>
      </Container>
    </footer>
  );
}
