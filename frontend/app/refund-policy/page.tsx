import type { Metadata } from "next";
import { LegalPageTemplate, LegalSection } from "@/components/templates/LegalPageTemplate";

export const metadata: Metadata = {
  title: "Refund Policy — Skilconomy Ltd",
  description: "Tuition cancellation, billing adjustments, and milestone refund policies at Skilconomy Ltd.",
};

const REFUND_SECTIONS: LegalSection[] = [
  {
    id: "training-tuition",
    number: "01",
    title: "Training tuition",
    paragraphs: [
      "[PENDING: approved legal text outlining refund eligibility windows for cohort enrollment, orientation phase cancellations, and administrative deduction rates.]",
      "[PENDING: approved legal text detailing policies on deferred enrollment, cohort transfers, and non-refundable deposit components.]",
    ],
    bulletPoints: [
      "[PENDING: Full refund window: cancellations submitted more than 14 business days prior to cohort commencement.]",
      "[PENDING: Partial refund window: cancellations between 7 and 14 business days prior to cohort commencement subject to administrative fees.]",
      "[PENDING: Post-commencement policy: tuition is non-refundable once instructional coursework has commenced; deferrals may be granted upon petition.]",
    ],
    table: {
      caption: "Tuition Cancellation & Refund Schedule [PENDING]",
      headers: ["Notice Period [PENDING]", "Tuition Refund Rate [PENDING]", "Administrative Fee [PENDING]"],
      rows: [
        ["> 14 days prior to cohort start", "100% of paid tuition", "None [PENDING]"],
        ["7 – 14 days prior to cohort start", "85% of paid tuition", "15% processing fee [PENDING]"],
        ["< 7 days prior to cohort start", "50% of paid tuition / credit voucher", "Voucher transfer fee [PENDING]"],
        ["After cohort commencement", "0% (Transfer eligibility subject to board review)", "Non-refundable [PENDING]"],
      ],
    },
  },
  {
    id: "services",
    number: "02",
    title: "Services",
    paragraphs: [
      "[PENDING: approved legal text on commercial service engagements, scoping deposits, and milestone-based deliverable sign-offs.]",
      "[PENDING: approved legal text stating that fees for accepted sprints and approved technical deliverables are non-refundable.]",
      "[PENDING: approved legal text detailing early termination rights and reconciliation of unspent escrow deposits.]",
    ],
    bulletPoints: [
      "[PENDING: Unspent retainer balances reconciled within 30 days of contract closeout.]",
      "[PENDING: Milestone dispute mechanisms prior to deliverable acceptance sign-off.]",
    ],
  },
  {
    id: "how-to-request-a-refund",
    number: "03",
    title: "How to request a refund",
    paragraphs: [
      "[PENDING: approved legal text providing instructions for submitting formal refund or adjustment requests through the billing portal or designated email.]",
      "[PENDING: approved legal text specifying required documentation: invoice number, transaction reference ID, and written justification.]",
    ],
  },
  {
    id: "how-refunds-are-processed",
    number: "04",
    title: "How refunds are processed",
    paragraphs: [
      "[PENDING: approved legal text detailing disbursement mechanisms, banking channels, processing timelines, and currency conversion adjustments.]",
      "[PENDING: approved legal text stating that approved refunds are credited back to the original source payment instrument.]",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageTemplate
      title="Refund Policy"
      badgeLabel="Billing Governance"
      lastUpdated="[PENDING: approved revision date]"
      noticeText="[PENDING: legal review required before publishing]"
      showReviewNotice={true}
      introDescription="[PENDING: approved introductory statement detailing fair, transparent refund mechanisms across Skilconomy Academy tuition and enterprise software engineering engagements.]"
      sections={REFUND_SECTIONS}
      supportEmail="[PENDING: billing@skilconomy.com]"
    />
  );
}
