import Link from "next/link";
import { ArrowRight, Layers, GraduationCap, FlaskConical, ShieldCheck, Zap, Globe } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function CorporateHomePage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <Section spacing="spacious" className="border-b border-[var(--border)] overflow-hidden">
        <Container>
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
            <Badge variant="accent" className="px-3.5 py-1 text-xs uppercase tracking-wider font-semibold">
              Frontend Foundation • Phase 1 MVP
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl leading-tight">
              The Digital Platform for{" "}
              <span className="text-[var(--brand-primary)]">Enterprise Services</span> &{" "}
              <span className="text-[var(--brand-primary)]">Talent Acceleration</span>
            </h1>

            <p className="text-lg md:text-xl text-[var(--muted-foreground)] max-w-2xl leading-relaxed">
              Skilconomy operates a unified digital infrastructure spanning high-impact engineering services, industry training programmes, and applied innovation labs.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button size="lg" asChild>
                <Link href="/services">
                  Explore Services
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/training">
                  View Training Programmes
                </Link>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link href="/dashboard">
                  Client Portal
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Core Experiences Section */}
      <Section spacing="default" background="surface" className="border-b border-[var(--border)]">
        <Container>
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Unified Platform Architecture
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--muted-foreground)]">
              A single, shared application foundation serving specialized experiences across dedicated domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Services Experience */}
            <Card className="flex flex-col justify-between hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)] mb-3">
                  <Layers className="h-6 w-6" />
                </div>
                <div className="flex items-center justify-between">
                  <CardTitle>Services Hub</CardTitle>
                  <Badge variant="outline">services.skilconomy.com</Badge>
                </div>
                <CardDescription className="pt-2">
                  Enterprise software engineering, cloud architecture, quotations, and project delivery pipelines.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                    Cloud Architecture & Modernization
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                    Digital Product Engineering
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]" />
                    Transparent Quotations & Invoicing
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="border-t border-[var(--border)] pt-4">
                <Button variant="outline" className="w-full justify-between" asChild>
                  <Link href="/services">
                    Enter Services Experience
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Training Academy */}
            <Card className="flex flex-col justify-between hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 mb-3">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div className="flex items-center justify-between">
                  <CardTitle>Training Academy</CardTitle>
                  <Badge variant="outline">training.skilconomy.com</Badge>
                </div>
                <CardDescription className="pt-2">
                  Intensive tech acceleration cohorts with practical delivery, industry mentorship, and verified credentials.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Cohort-based Practical Curricula
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Acceptance & Invitation Account Flow
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Hands-on Portfolio Capstones
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="border-t border-[var(--border)] pt-4">
                <Button variant="outline" className="w-full justify-between" asChild>
                  <Link href="/training">
                    Explore Programmes
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            {/* Skilconomy Labs */}
            <Card className="flex flex-col justify-between hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 mb-3">
                  <FlaskConical className="h-6 w-6" />
                </div>
                <div className="flex items-center justify-between">
                  <CardTitle>Skilconomy Labs</CardTitle>
                  <Badge variant="outline">Integrated Phase 1</Badge>
                </div>
                <CardDescription className="pt-2">
                  Applied research, open-source technology frameworks, AI automation, and internal product incubation.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    Applied AI & Machine Intelligence
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    Open Source Tooling & Infrastructure
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    Corporate Website Integration
                  </li>
                </ul>
              </CardContent>
              <CardFooter className="border-t border-[var(--border)] pt-4">
                <Button variant="ghost" className="w-full justify-between" disabled>
                  <span>Labs Showcase Coming Soon</span>
                  <Badge variant="outline" className="text-[10px]">Phase 1</Badge>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Foundation Pillars */}
      <Section spacing="default">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--brand-primary)]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--foreground)]">Enterprise Security</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)] leading-relaxed">
                  Strict type safety, secure credential handling, server-side secret isolation, and CORS/auth alignment.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--brand-primary)]">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--foreground)]">Host-Based Routing Ready</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)] leading-relaxed">
                  Architected to transparently serve Corporate, Services, and Training without duplicated deployments.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--brand-primary)]">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--foreground)]">Shared Design System</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)] leading-relaxed">
                  Curated design tokens, accessible shadcn primitives, and unified brand styling across all touchpoints.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
