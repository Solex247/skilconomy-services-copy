import Link from "next/link";
import { ArrowLeft, CheckCircle2, UserCheck, GraduationCap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProgrammeDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ProgrammeDetailPageProps) {
  const { slug } = await params;
  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toLowerCase() + word.slice(1))
    .join(" ");

  return {
    title: `${formattedTitle} — Skilconomy Training`,
    description: `Curriculum specifications and application guidelines for ${formattedTitle}.`,
  };
}

export default async function ProgrammeDetailPage({ params }: ProgrammeDetailPageProps) {
  const { slug } = await params;
  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toLowerCase() + word.slice(1))
    .join(" ");

  return (
    <div className="flex-1 flex flex-col">
      <PageHeader
        badge={<Badge variant="outline">Curriculum Specification</Badge>}
        title={formattedTitle}
        description="Comprehensive technical syllabus, cohort prerequisites, and acceptance admissions timeline."
      >
        <Button variant="outline" size="sm" asChild>
          <Link href="/training/programmes">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to All Programmes
          </Link>
        </Button>
      </PageHeader>

      <Section spacing="default">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Syllabus & Core Modules</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-[var(--muted-foreground)] leading-relaxed">
                  <p>
                    The {formattedTitle} programme emphasizes practical technical execution over passive lectures. Each student builds enterprise-standard applications following strict CI/CD pipelines, automated testing requirements, and peer code reviews.
                  </p>
                  <div className="pt-2">
                    <h4 className="font-semibold text-[var(--foreground)] mb-3">Structured Learning Milestones:</h4>
                    <ul className="space-y-2.5">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-[var(--foreground)]">Module 1: Foundations & Architecture Patterns</strong>
                          <p className="text-xs text-[var(--muted-foreground)]">Clean code principles, type safety, modular structures, and state management models.</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-[var(--foreground)]">Module 2: Enterprise API Design & Distributed Data</strong>
                          <p className="text-xs text-[var(--muted-foreground)]">PostgreSQL data modeling, connection pooling, indexing, and asynchronous job queues.</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-[var(--foreground)]">Module 3: DevOps, Containers & Deployment</strong>
                          <p className="text-xs text-[var(--muted-foreground)]">Docker containerization, staging environments, secret management, and observability.</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-[var(--foreground)]">Module 4: Capstone Engineering Delivery</strong>
                          <p className="text-xs text-[var(--muted-foreground)]">End-to-end multi-tenant system built and deployed to production with live user validation.</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Admission Flow Explanation */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    <CardTitle>Admissions & Student Portal Flow</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-[var(--muted-foreground)] leading-relaxed">
                  <p>
                    To maintain high instructional quality and meaningful peer collaboration, admission is selective.
                  </p>
                  <ol className="list-decimal pl-5 space-y-1.5 text-xs text-[var(--muted-foreground)]">
                    <li>Submit your initial candidate application for screening review.</li>
                    <li>Technical assessment and readiness interview with an instructor.</li>
                    <li>Official acceptance notification and student seat allocation.</li>
                    <li>Account activation link sent via email to establish your secure credentials and enter the student portal.</li>
                  </ol>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Column */}
            <div className="space-y-6">
              <Card className="border-[var(--brand-primary)]/30 bg-[var(--surface)]">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)] mb-2">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">Apply for Next Cohort</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-[var(--muted-foreground)]">
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between py-1 border-b border-[var(--border)]">
                      <span>Format</span>
                      <span className="font-semibold text-[var(--foreground)]">Live Cohort + Lab</span>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-[var(--border)]">
                      <span>Admission</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">Applications Open</span>
                    </div>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href="/dashboard">
                      Begin Candidate Application
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
