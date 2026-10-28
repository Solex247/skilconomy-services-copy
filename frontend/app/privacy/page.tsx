import type { Metadata } from "next";
import { LegalPageTemplate, LegalSection } from "@/components/templates/LegalPageTemplate";

export const metadata: Metadata = {
  title: "Privacy Policy — Skilconomy Ltd",
  description: "Privacy policy and data governance practices at Skilconomy Ltd.",
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "what-we-collect",
    number: "01",
    title: "What we collect",
    paragraphs: [
      "[PENDING: approved legal text describing the categories of information collected across Skilconomy platforms, enterprise services engagements, and training academies.]",
      "[PENDING: approved legal text regarding account credentials, organizational profile data, project telemetry, and communication logs.]",
    ],
    bulletPoints: [
      "[PENDING: Information you provide directly: identity verification, contact points, and billing identifiers.]",
      "[PENDING: Technical telemetry: IP addresses, session identifiers, browser specifications, and platform analytics.]",
      "[PENDING: Engagement documentation: project specifications, code repositories submitted for audit, and curriculum progress.]",
    ],
  },
  {
    id: "how-we-use-it",
    number: "02",
    title: "How we use it",
    paragraphs: [
      "[PENDING: approved legal text outlining legitimate operational purposes for processing collected data, including delivering scoped services and student cohort administration.]",
      "[PENDING: approved legal text on platform optimization, security monitoring, fraud prevention, and regulatory compliance.]",
    ],
    table: {
      caption: "Data Category & Processing Purpose Matrix [PENDING]",
      headers: ["Data Category [PENDING]", "Processing Purpose [PENDING]", "Legal Basis [PENDING]"],
      rows: [
        ["Identity & Contact Data", "Platform access & communication", "Contractual necessity [PENDING]"],
        ["Client Code & Repositories", "Software delivery & QA audit", "Statement of Work execution [PENDING]"],
        ["Student Performance Metrics", "Certification & cohort tracking", "Legitimate interest [PENDING]"],
        ["Telemetry & Access Logs", "Security & infrastructure audit", "Legal obligation [PENDING]"],
      ],
    },
  },
  {
    id: "who-we-share-it-with",
    number: "03",
    title: "Who we share it with",
    paragraphs: [
      "[PENDING: approved legal text outlining third-party service providers, cloud infrastructure vendors, and payment processors.]",
      "[PENDING: approved legal text stating strictly that Skilconomy does not sell, lease, or monetize personal or enterprise data.]",
    ],
    bulletPoints: [
      "[PENDING: Infrastructure and hosting providers under strict data processing agreements.]",
      "[PENDING: Accredited certification bodies for verified training cohorts.]",
      "[PENDING: Legal and regulatory authorities when mandated under applicable statutory jurisdictions.]",
    ],
  },
  {
    id: "how-we-store-and-protect-it",
    number: "04",
    title: "How we store and protect it",
    paragraphs: [
      "[PENDING: approved legal text on encryption standards (TLS 1.3 in transit, AES-256 at rest), access control policies, and physical server safeguards.]",
      "[PENDING: approved legal text regarding incident response protocols and confidentiality obligations.]",
    ],
  },
  {
    id: "how-long-we-keep-it",
    number: "05",
    title: "How long we keep it",
    paragraphs: [
      "[PENDING: approved legal text specifying data retention schedules for active enterprise contracts, student records, and inactive accounts.]",
      "[PENDING: approved legal text regarding secure archival and cryptographic deletion procedures.]",
    ],
  },
  {
    id: "your-choices-and-rights",
    number: "06",
    title: "Your choices and rights",
    paragraphs: [
      "[PENDING: approved legal text summarizing individual rights under applicable statutory regimes (including UK GDPR and NDPA): right of access, rectification, erasure, and data portability.]",
    ],
    bulletPoints: [
      "[PENDING: Right to request a certified export of stored personal data.]",
      "[PENDING: Right to object to automated processing or profiling.]",
      "[PENDING: Right to lodge inquiries with designated supervisory data authorities.]",
    ],
  },
  {
    id: "cookies",
    number: "07",
    title: "Cookies",
    paragraphs: [
      "[PENDING: approved legal text on essential session cookies, analytics tags, and preference storage across skilconomy.com and its subdomains.]",
      "[PENDING: approved legal text describing how users can configure browser cookie preferences and opt-out mechanisms.]",
    ],
  },
  {
    id: "contact-us",
    number: "08",
    title: "Contact us",
    paragraphs: [
      "[PENDING: approved legal text providing official coordinates for our Data Protection Office and privacy governance desk.]",
      "[PENDING: approved legal text with response time guidelines for verified Subject Access Requests (SAR).]",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageTemplate
      title="Privacy Policy"
      badgeLabel="Data Governance"
      lastUpdated="[PENDING: approved revision date]"
      noticeText="[PENDING: legal review required before publishing]"
      showReviewNotice={true}
      introDescription="[PENDING: approved introductory statement outlining Skilconomy Ltd’s commitment to data privacy, organizational confidentiality, and compliance with statutory frameworks.]"
      sections={PRIVACY_SECTIONS}
      supportEmail="[PENDING: privacy@skilconomy.com]"
    />
  );
}
