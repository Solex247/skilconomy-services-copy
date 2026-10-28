import type { Metadata } from "next";
import ContactPageContent from "@/components/sections/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us — Skilconomy Ltd",
  description:
    "Get in touch with the Skilconomy team for software engineering services, training academy cohorts, or general business enquiries.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
