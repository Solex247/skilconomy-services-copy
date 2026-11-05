import { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Service — Skilconomy Ltd",
  description: "Terms and conditions governing access to and usage of Skilconomy digital platforms and services.",
};

export default function TermsPage() {
  return (
    <div className="flex-1 pb-16">
      <PageHeader
        title="Terms of Service"
        description="Effective Date: January 1, 2026. Standard terms governing enterprise contracts, student portal access, and software delivery."
      />

      <Container className="mt-12 max-w-4xl prose dark:prose-invert">
        <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">1. Acceptance of Terms</h2>
            <p>
              By accessing any service, digital portal, or curriculum provided by Skilconomy Ltd, you agree to comply with and be bound by these Terms of Service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">2. Professional Services &amp; SOWs</h2>
            <p>
              Engineering deliverables, milestones, and intellectual property ownership for bespoke development projects are governed by individual Statements of Work executed under our Master Services Agreement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">3. Academy &amp; Student Code of Conduct</h2>
            <p>
              Students and cohort participants must uphold academic honesty, respectful collaboration, and non-disclosure obligations concerning proprietary lab codebases.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
