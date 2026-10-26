import { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Refund Policy — Skilconomy Ltd",
  description: "Tuition cancellation, billing adjustments, and milestone refund policies.",
};

export default function RefundPolicyPage() {
  return (
    <div className="flex-1 pb-16">
      <PageHeader
        title="Refund & Cancellation Policy"
        description="Effective Date: January 1, 2026. Clear, fair guidelines covering cohort admissions, individual enrollments, and milestone billing."
      />

      <Container className="mt-12 max-w-4xl prose dark:prose-invert">
        <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">1. Training Academy Cohorts</h2>
            <p>
              Tuition payments are fully refundable up to 14 days prior to cohort kickoff. Within 14 days of kickoff, a 15% administrative fee applies. Once instructional classes begin, tuition is non-refundable, but credit may be transferred to a future cohort.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">2. Commercial Engineering Milestones</h2>
            <p>
              Engineering sprints and milestone fees follow the acceptance criteria defined in the project SOW. Milestone deposits are credited towards deliverable completion and sign-off.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">3. Resolution Requests</h2>
            <p>
              Direct refund or billing disputes to billing@skilconomy.com with your invoice number and engagement details.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
