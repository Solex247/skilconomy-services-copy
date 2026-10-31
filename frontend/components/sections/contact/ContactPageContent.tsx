import * as React from "react";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Sparkles,
  Clock,
  MessageSquare,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";

const OFFICIAL_EMAILS = [
  {
    label: "General Enquiries",
    email: "contact@skilconomy.com",
    description: "For corporate partnerships, general questions, and press.",
  },
  {
    label: "Services & Engineering",
    email: "services@skilconomy.com",
    description: "For digital delivery, architecture inquiries, and project queries.",
  },
  {
    label: "Training & Admissions",
    email: "admissions@skilconomy.com",
    description: "For academy tracks, student admissions, and corporate cohorts.",
  },
];

const OFFICIAL_PHONES = [
  { label: "London Desk", number: "+44 (0) 20 8144 9200", tel: "+442081449200" },
  { label: "Lagos Desk", number: "+234 810 000 7545", tel: "+2348100007545" },
];

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://linkedin.com/company/skilconomy" },
  { name: "X (Twitter)", href: "https://x.com/skilconomy" },
  { name: "GitHub", href: "https://github.com/skilconomy" },
  { name: "YouTube", href: "https://youtube.com/@skilconomy" },
];

export default function ContactPageContent() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 text-slate-900">
      <Container className="max-w-7xl">
        {/* ============================================================
            1. HERO / PAGE HEADER
           ============================================================ */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-bold text-[#007AFF] mb-4">
            <Sparkles className="h-3.5 w-3.5 text-[#007AFF]" />
            <span>GET IN TOUCH</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950">
            Contact Us
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Have a question about Skilconomy, our services, or a potential partnership? We&apos;d be happy to hear from you.
          </p>
        </div>

        {/* ============================================================
            2. OFFICIAL CONTACT DETAILS GRID
           ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 sm:mb-16">
          {/* Card 1: Official Email Channels */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#007AFF] mb-5">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-950 mb-2">
                Email Us
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
                Reach out directly to our dedicated email channels for timely support.
              </p>

              <div className="space-y-4">
                {OFFICIAL_EMAILS.map((item) => (
                  <div key={item.label} className="border-t border-slate-100 pt-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                      {item.label}
                    </p>
                    <a
                      href={`mailto:${item.email}`}
                      className="text-sm font-semibold text-[#007AFF] hover:underline break-all"
                    >
                      {item.email}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Locations & Desks */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#007AFF] mb-5">
                <Building2 className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-950 mb-2">
                Corporate Headquarters
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
                Operating desks for technology infrastructure and advisory delivery.
              </p>

              <div className="space-y-5">
                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    <span>Locations</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    Innovation Campus, Level 4 Tech Quarter, London &amp; Lagos Desks
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    <span>Phone Desks</span>
                  </div>
                  <div className="space-y-1.5">
                    {OFFICIAL_PHONES.map((phone) => (
                      <div key={phone.label} className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 text-xs">{phone.label}:</span>
                        <a
                          href={`tel:${phone.tel}`}
                          className="font-medium text-slate-900 hover:text-[#007AFF] transition-colors"
                        >
                          {phone.number}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>Operating Hours</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Monday &ndash; Friday: 9:00 AM &ndash; 6:00 PM (GMT / WAT)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Connect & Collaboration */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="h-12 w-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#007AFF] mb-5">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-950 mb-2">
                Connect With Us
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
                Follow our official channels for news, research breakthroughs, and venture updates.
              </p>

              <div className="space-y-3 border-t border-slate-100 pt-4">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-full-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all text-sm font-medium text-slate-700 hover:text-[#007AFF] group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#007AFF] transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            3. CONSULTATION CALL TO ACTION (Redirecting to Services)
           ============================================================ */}
        <div className="rounded-3xl border border-slate-200/90 bg-linear-to-br from-slate-900 via-slate-900 to-blue-950 p-8 sm:p-12 lg:p-14 text-white shadow-xl relative overflow-hidden">
          {/* Subtle ambient lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#007AFF]/25 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-xs font-bold text-cyan-300 uppercase tracking-wider mb-4">
              PROJECT SCOPING &amp; ADVISORY
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-3">
              Looking to scope a project or partnership?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              Our full consultation questionnaire is available on the Services page. Submit your project requirements, scope baselines, and preferred scheduling directly to our engineering leadership.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-[#007AFF] hover:bg-[#0066D6] text-white font-semibold shadow-md border-0 rounded-full"
              >
                <Link href="/services#consultation">
                  Request a Consultation
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white rounded-full"
              >
                <Link href="/services">
                  Explore All Services
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
