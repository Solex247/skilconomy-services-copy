import type { Metadata } from "next";
import { LegalPageTemplate, LegalSection } from "@/components/templates/LegalPageTemplate";

export const metadata: Metadata = {
  title: "Terms of Service — Skilconomy Ltd",
  description: "Terms and conditions governing access to and usage of Skilconomy digital platforms and services.",
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    number: "01",
    title: "Acceptance of terms",
    paragraphs: [
      "[PENDING: approved legal text stating that access to skilconomy.com, services.skilconomy.com, and training.skilconomy.com constitutes binding acceptance of these terms.]",
      "[PENDING: approved legal text regarding corporate authority and capacity to bind client organizations.]",
    ],
  },
  {
    id: "services-and-statements-of-work",
    number: "02",
    title: "Services & Statements of Work",
    paragraphs: [
      "[PENDING: approved legal text defining the hierarchy between master terms, executed Statements of Work (SOWs), and agile sprint deliverables.]",
      "[PENDING: approved legal text on milestone approval protocols, acceptance testing windows, and change request procedures.]",
    ],
    table: {
      caption: "Engagement Framework & Governance Hierarchy [PENDING]",
      headers: ["Agreement Instrument [PENDING]", "Governing Scope [PENDING]", "Precedence Order [PENDING]"],
      rows: [
        ["Master Services Agreement (MSA)", "Baseline legal, IP, & warranty terms", "Level 1 (Highest) [PENDING]"],
        ["Statement of Work (SOW)", "Milestone deliverables & schedules", "Level 2 (Specific scopes) [PENDING]"],
        ["Platform Terms of Service", "Online portal & account interaction", "Level 3 (Operational) [PENDING]"],
      ],
    },
  },
  {
    id: "academy-and-cohort-participation",
    number: "03",
    title: "Academy & cohort participation",
    paragraphs: [
      "[PENDING: approved legal text governing admissions, code of conduct, academic integrity, and attendance expectations for Skilconomy Academy cohorts.]",
      "[PENDING: approved legal text addressing peer collaboration standards and non-disclosure obligations for lab repository access.]",
    ],
    bulletPoints: [
      "[PENDING: Mandatory adherence to intellectual property non-disclosure for proprietary lab architectures.]",
      "[PENDING: Verification requirements for issued certificates and digital badges.]",
    ],
  },
  {
    id: "intellectual-property",
    number: "04",
    title: "Intellectual property & proprietary rights",
    paragraphs: [
      "[PENDING: approved legal text confirming that bespoke deliverables transfer to clients upon full milestone payment as stipulated in SOWs.]",
      "[PENDING: approved legal text reserving Skilconomy’s background IP, reusable platform frameworks, and proprietary training curricula.]",
    ],
  },
  {
    id: "user-accounts-and-security",
    number: "05",
    title: "User accounts & security",
    paragraphs: [
      "[PENDING: approved legal text on credential safeguarding, authorized representative appointments, and notification timelines for suspected compromises.]",
    ],
  },
  {
    id: "warranties-and-liability",
    number: "06",
    title: "Warranties and limitation of liability",
    paragraphs: [
      "[PENDING: approved legal text defining limited technical warranties for shipped software deliverables and disclaimers for third-party upstream APIs.]",
      "[PENDING: approved legal text outlining liability caps and exclusion of indirect or consequential damages.]",
    ],
  },
  {
    id: "termination-and-suspension",
    number: "07",
    title: "Termination & suspension",
    paragraphs: [
      "[PENDING: approved legal text on cure periods for material breach, convenience termination provisions, and immediate suspension triggers for security violations.]",
    ],
  },
  {
    id: "governing-law",
    number: "08",
    title: "Governing law & dispute resolution",
    paragraphs: [
      "[PENDING: approved legal text establishing governing jurisdiction, mediation prerequisites, and arbitration venue.]",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageTemplate
      title="Terms of Service"
      badgeLabel="Commercial Terms"
      lastUpdated="[PENDING: approved revision date]"
      noticeText="[PENDING: legal review required before publishing]"
      showReviewNotice={true}
      introDescription="[PENDING: approved introductory statement defining the commercial and operational terms governing client engagements, student participation, and portal access at Skilconomy Ltd.]"
      sections={TERMS_SECTIONS}
      supportEmail="[PENDING: legal@skilconomy.com]"
    />
  );
}
