import type { Metadata } from "next";
import ContactPageContent from "@/components/sections/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us | Skilconomy",
  description:
    "Have a question about Skilconomy, our services, or a potential partnership? We'd be happy to hear from you. Get in touch with our team or request a consultation.",
  openGraph: {
    title: "Contact Us | Skilconomy",
    description:
      "Have a question about Skilconomy, our services, or a potential partnership? We'd be happy to hear from you.",
    type: "website",
    locale: "en_NG",
    siteName: "Skilconomy Digital Platform",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
