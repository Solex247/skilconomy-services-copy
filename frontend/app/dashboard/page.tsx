import Link from "next/link";
import { Shield, Layers, GraduationCap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Portal & Workspace — Skilconomy",
  description: "Client portal and student dashboard foundation for Skilconomy platform.",
};

export default function DashboardPage() {
  return (
    <div className="flex-1 flex flex-col">
      <PageHeader
        badge={<Badge variant="accent">Portal Foundation</Badge>}
        title="Client & Student Portal"
        description="Centralized workspace foundation for project delivery milestones, invoices, and cohort curriculum access."
      />

      <Section spacing="default">
        <Container>
          <div className="space-y-8 max-w-4xl">
            {/* Status Alert */}
            <Alert variant="info">
              <Shield className="h-4 w-4" />
              <AlertTitle>Foundation Ready • Authentication Integration Pending</AlertTitle>
              <AlertDescription>
                Full session management and account activation flows are scheduled for subsequent feature branches. Student accounts are created upon admission with secure email set-password links.
              </AlertDescription>
            </Alert>

            {/* Portal Capabilities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Client Services Panel */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)]">
                      <Layers className="h-5 w-5" />
                    </div>
                    <Badge variant="outline">Client View</Badge>
                  </div>
                  <CardTitle>Enterprise Client Workspace</CardTitle>
                  <CardDescription>
                    Track active service agreements, review milestone deliverables, approve quotations, and inspect invoices.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="rounded-md border border-[var(--border)] p-3 text-xs text-[var(--muted-foreground)]">
                    <span className="font-semibold text-[var(--foreground)]">Provisional Feature Modules:</span>
                    <ul className="mt-1.5 list-disc pl-4 space-y-1">
                      <li>Project milestone approvals & Gantt schedule</li>
                      <li>Invoicing & Paystack / Stripe gateway integration</li>
                      <li>Direct communication with technical lead</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Student Academy Panel */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <Badge variant="outline">Student View</Badge>
                  </div>
                  <CardTitle>Cohort Learning Portal</CardTitle>
                  <CardDescription>
                    Access curriculum repos, submit milestone pull requests, receive code review feedback, and earn certificates.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="rounded-md border border-[var(--border)] p-3 text-xs text-[var(--muted-foreground)]">
                    <span className="font-semibold text-[var(--foreground)]">Admissions & Onboarding Flow:</span>
                    <ul className="mt-1.5 list-disc pl-4 space-y-1">
                      <li>Candidate application submitted via public portal</li>
                      <li>Invitation & password initialization via secure token</li>
                      <li>LMS cohort schedule & mentor matching</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg border border-[var(--border)] bg-[var(--surface)]">
              <span className="text-sm text-[var(--muted-foreground)]">
                Ready to review public offerings?
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/services">Services Catalogue</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/training/programmes">Training Programmes</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
