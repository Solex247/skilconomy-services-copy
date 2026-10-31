"use client";

import * as React from "react";
import Link from "next/link";
import { Shield, GraduationCap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AccessDenied } from "@/components/auth/AccessDenied";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { apiClient } from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import { ApiClientError } from "@/lib/api/errors";
import { getStoredToken, setStoredToken } from "@/lib/auth";
import type { LoginResponse } from "@/lib/auth/types";

export default function DashboardPage() {
  const [access, setAccess] = React.useState<"loading" | "student" | "unauthenticated" | "forbidden" | "error">("loading");
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setAccess("unauthenticated");
      return;
    }

    const controller = new AbortController();
    setAccess("loading");

    apiClient
      .get<LoginResponse>(ENDPOINTS.AUTH.ME, {
        authToken: token,
        signal: controller.signal,
      })
      .then(({ user }) => {
        if (!controller.signal.aborted) {
          setAccess(user?.role === "student" ? "student" : "forbidden");
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof ApiClientError && error.status === 401) {
          setStoredToken(null);
          setAccess("unauthenticated");
          return;
        }
        if (error instanceof ApiClientError && error.status === 403) {
          setAccess("forbidden");
          return;
        }
        setAccess("error");
      });

    return () => controller.abort();
  }, [attempt]);

  if (access === "loading") {
    return <LoadingState message="Verifying your student access..." fullHeight />;
  }
  if (access === "unauthenticated") {
    return <AccessDenied variant="login-required" nextPath="/dashboard" />;
  }
  if (access === "forbidden") {
    return <AccessDenied variant="forbidden" />;
  }
  if (access === "error") {
    return (
      <ErrorState
        title="Unable to verify access"
        message="We could not verify your student account. Please try again."
        onRetry={() => setAttempt((current) => current + 1)}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <PageHeader
        badge={<Badge variant="accent">Student Portal</Badge>}
        title="Student Dashboard"
        description="Your Skilconomy Academy learning workspace."
      />

      <Section spacing="default">
        <Container>
          <div className="space-y-8 max-w-4xl">
            {/* Status Alert */}
            <Alert variant="info">
              <Shield className="h-4 w-4" />
              <AlertTitle>Student workspace</AlertTitle>
              <AlertDescription>
                Your learning workspace is being prepared. Further instructions will be shared after your application has been reviewed.
              </AlertDescription>
            </Alert>

            <div className="max-w-2xl">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <Badge variant="outline">Student View</Badge>
                  </div>
                  <CardTitle>Cohort Learning Workspace</CardTitle>
                  <CardDescription>
                    Access curriculum repos, submit milestone pull requests, receive code review feedback, and earn certificates.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="rounded-full-md border border-[var(--border)] p-3 text-xs text-[var(--muted-foreground)]">
                    <span className="font-semibold text-[var(--foreground)]">Learning resources:</span>
                    <ul className="mt-1.5 list-disc pl-4 space-y-1">
                      <li>Curriculum and cohort schedule</li>
                      <li>Project milestones and mentor feedback</li>
                      <li>Progress and certificate information</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-full-lg border border-[var(--border)] bg-[var(--surface)]">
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
