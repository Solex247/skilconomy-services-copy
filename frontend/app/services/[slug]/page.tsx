import Link from "next/link";
import { ArrowLeft, CheckCircle2, FileText, Send } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ServiceDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toLowerCase() + word.slice(1))
    .join(" ");

  return {
    title: `${formattedTitle} — Skilconomy Services`,
    description: `Enterprise delivery specifications and quotation models for ${formattedTitle}.`,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toLowerCase() + word.slice(1))
    .join(" ");

  return (
    <div className="flex-1 flex flex-col">
      <PageHeader
        badge={<Badge variant="outline">Service Specification</Badge>}
        title={formattedTitle}
        description="Detailed delivery specifications, governance framework, and scoped engagement phases."
      >
        <Button variant="outline" size="sm" asChild>
          <Link href="/services">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to All Services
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
                  <CardTitle>Delivery Model & Capabilities</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-[var(--muted-foreground)] leading-relaxed">
                  <p>
                    Skilconomy delivers {formattedTitle.toLowerCase()} through agile milestones with transparent tracking in the client portal. Our senior engineering teams work closely with your technical leaders to define measurable outcomes, architectural baselines, and rigorous QA criteria.
                  </p>
                  <div className="pt-2">
                    <h4 className="font-semibold text-[var(--foreground)] mb-3">Key Deliverables Included:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <span>Comprehensive architecture documentation and technology blueprints</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <span>Production-ready codebase with unit, integration, and security test suites</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <span>Automated CI/CD pipelines and infrastructure deployment scripts</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <span>Milestone sign-offs and hands-on handover training for your internal teams</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quality Assurance & Governance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-[var(--muted-foreground)]">
                  <p>
                    Every engagement follows strict governance protocols, with milestone check-ins, automated code quality benchmarks, and security vulnerability scans executed before production deployment.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Column */}
            <div className="space-y-6">
              <Card className="border-[var(--brand-primary)]/30 bg-[var(--surface)]">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)] mb-2">
                    <FileText className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">Request Quotation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-[var(--muted-foreground)]">
                  <p>
                    Submit your preliminary scope requirements to receive a formal breakdown including timelines, team composition, and transparent fee schedules.
                  </p>
                  <Button className="w-full gap-2" asChild>
                    <Link href="/dashboard">
                      <Send className="h-4 w-4" />
                      Initiate Scoping in Portal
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
