import { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy — Skilconomy Ltd",
  description: "Privacy policy and data governance practices at Skilconomy Ltd.",
};

export default function PrivacyPage() {
  return (
    <div className="flex-1 pb-16">
      <PageHeader
        title="Privacy Policy"
        description="Effective Date: January 1, 2026. This policy describes how Skilconomy Ltd collects, utilizes, and protects user and organization data."
      />

      <Container className="mt-12 max-w-4xl prose dark:prose-invert">
        <div className="space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">1. Information We Collect</h2>
            <p>
              Skilconomy Ltd collects information necessary to deliver enterprise engineering solutions, manage client accounts, operate cohort training platforms, and facilitate communication across our ecosystem.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">2. How Data is Utilized</h2>
            <p>
              Your data is utilized solely for legitimate operational purposes: authentication, technical service provisioning, billing, talent verification, and direct customer support. We do not sell or rent personal information to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">3. Compliance and Security</h2>
            <p>
              We maintain technical and operational security safeguards aligned with international standards including UK GDPR and the Nigeria Data Protection Act (NDPA). All sensitive transmissions utilize TLS 1.3 encryption.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">4. Contact Data Protection Officer</h2>
            <p>
              For data access requests or privacy inquiries, contact our Data Protection Office at privacy@skilconomy.com.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
