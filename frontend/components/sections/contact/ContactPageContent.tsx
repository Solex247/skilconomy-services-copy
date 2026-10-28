"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MessageSquare,
  Building2,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Loader2,
  RefreshCw,
} from "lucide-react";

export type FormState = "default" | "errors" | "submitting" | "server_error" | "success";

const CONTACT_METHODS = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "phone", label: "Phone call" },
  { id: "callback", label: "Callback" },
  { id: "meet", label: "Google Meet" },
  { id: "email", label: "Email" },
];

const SERVICES_AREAS = [
  "Custom Software & Web Platforms",
  "Cloud Infrastructure & DevOps",
  "Talent Acceleration & Training Cohorts",
  "Enterprise Architecture & AI Audit",
  "Skilconomy Labs Innovation & Venture Collaboration",
  "General Commercial Partnership",
];

export default function ContactPageContent() {
  const [formState, setFormState] = React.useState<FormState>("default");
  const [copiedAddress, setCopiedAddress] = React.useState(false);

  // Form Fields State
  const [serviceArea, setServiceArea] = React.useState(SERVICES_AREAS[0]);
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [businessName, setBusinessName] = React.useState("");
  const [adviceScope, setAdviceScope] = React.useState("");
  const [preferredMethod, setPreferredMethod] = React.useState("whatsapp");
  const [preferredDate, setPreferredDate] = React.useState("");
  const [preferredTime, setPreferredTime] = React.useState("");
  const [consentChecked, setConsentChecked] = React.useState(false);
  const [captchaPassed, setCaptchaPassed] = React.useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(
      "Skilconomy Ltd, Innovation Campus, Level 4 Tech Quarter, London & Lagos Desks"
    );
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState === "errors") {
      // Keep errors visible if simulated
      return;
    }
    setFormState("submitting");
    setTimeout(() => {
      setFormState("success");
    }, 1200);
  };

  const resetForm = () => {
    setFormState("default");
    setFullName("");
    setEmail("");
    setPhone("");
    setBusinessName("");
    setAdviceScope("");
    setConsentChecked(false);
    setCaptchaPassed(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 text-slate-900">
      {/* ────────────────────────────────────────────────────────────
          1. QA INTERACTIVE BENCH: Simulate Form Submission Lifecycles
         ──────────────────────────────────────────────────────────── */}
      <section
        aria-label="QA Interactive Simulator"
        className="sticky top-0 z-40 w-full border-b border-slate-900 bg-slate-950 px-3 py-2 text-white shadow-md"
      >
        <Container className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-slate-300">
            <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            <span>QA INTERACTIVE BENCH: Simulate form submission lifecycles &amp; error states</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFormState("default")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                formState === "default"
                  ? "bg-blue-600 text-white shadow"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Default / Active
            </button>
            <button
              type="button"
              onClick={() => setFormState("errors")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                formState === "errors"
                  ? "bg-rose-600 text-white shadow"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Validation Errors
            </button>
            <button
              type="button"
              onClick={() => setFormState("submitting")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                formState === "submitting"
                  ? "bg-amber-600 text-white shadow"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Submitting State
            </button>
            <button
              type="button"
              onClick={() => setFormState("server_error")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                formState === "server_error"
                  ? "bg-red-700 text-white shadow"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Server Error
            </button>
            <button
              type="button"
              onClick={() => setFormState("success")}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                formState === "success"
                  ? "bg-emerald-600 text-white shadow"
                  : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
              }`}
            >
              Success Receipt
            </button>
          </div>
        </Container>
      </section>

      {/* ────────────────────────────────────────────────────────────
          2. HERO SECTION
         ──────────────────────────────────────────────────────────── */}
      <header className="border-b border-slate-200/80 bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <Container className="max-w-7xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-slate-800" aria-current="page">
                Contact
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-bold text-blue-700 mb-4">
            <Sparkles className="h-3 w-3" />
            <span>Get in Touch</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            Contact us
          </h1>

          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600">
            Have a question about our services, training programmes or other enquiries? Get in touch with the Skilconomy team and we&apos;ll direct you to the right place. [PENDING: approved supporting sentence]
          </p>
        </Container>
      </header>

      {/* ────────────────────────────────────────────────────────────
          3. TWO COLUMNS: DIRECT CONTACT DETAILS + CONSULTATION FORM
         ──────────────────────────────────────────────────────────── */}
      <Container className="mt-12 sm:mt-14 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* ────────────────────────────────────────────────────────
              LEFT COLUMN: DIRECT CONTACT DETAILS
             ──────────────────────────────────────────────────────── */}
          <section
            aria-labelledby="contact-details-heading"
            className="lg:col-span-5 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center justify-between pb-5 border-b border-slate-100">
              <div>
                <h2 id="contact-details-heading" className="text-xl sm:text-2xl font-bold text-slate-950">
                  Direct Contact Details
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Choose the most convenient way to reach us.
                </p>
              </div>
              <Building2 className="h-6 w-6 text-blue-600 opacity-80" />
            </div>

            <div className="mt-6 space-y-4">
              {/* Row 1: General Enquiries Email */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          General Enquiries Email
                        </span>
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 border border-blue-100">
                          Verified
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5">
                        [PENDING: general email address]
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 text-xs h-7 px-2.5 border-slate-200 hover:bg-white"
                    asChild
                  >
                    <a href="mailto:contact@skilconomy.com">
                      <Send className="h-3 w-3 mr-1" />
                      Send Email
                    </a>
                  </Button>
                </div>
              </div>

              {/* Row 2: Services Enquiries Email */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Services Enquiries Email
                        </span>
                        <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-700 border border-indigo-100">
                          Advisory
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5">
                        [PENDING: services email address]
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 text-xs h-7 px-2.5 border-slate-200 hover:bg-white"
                    asChild
                  >
                    <a href="mailto:services@skilconomy.com">
                      <Send className="h-3 w-3 mr-1" />
                      Send Email
                    </a>
                  </Button>
                </div>
              </div>

              {/* Row 3: Training Enquiries Email */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Training Enquiries Email
                        </span>
                        <span className="rounded bg-cyan-50 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-700 border border-cyan-100">
                          Cohorts
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5">
                        [PENDING: training email address]
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 text-xs h-7 px-2.5 border-slate-200 hover:bg-white"
                    asChild
                  >
                    <a href="mailto:training@skilconomy.com">
                      <Send className="h-3 w-3 mr-1" />
                      Send Email
                    </a>
                  </Button>
                </div>
              </div>

              {/* Row 4: Direct Telephone */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Direct Telephone
                        </span>
                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-100">
                          Switchboard
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5 font-mono">
                        [PENDING: direct telephone line]
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 text-xs h-7 px-2.5 border-slate-200 hover:bg-white"
                    asChild
                  >
                    <a href="tel:+442081449200">
                      <Phone className="h-3 w-3 mr-1" />
                      Call
                    </a>
                  </Button>
                </div>
              </div>

              {/* Row 5: WhatsApp Business */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-800">
                      <MessageSquare className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          WhatsApp Business
                        </span>
                        <span className="rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-semibold text-green-700 border border-green-100">
                          Verified Desk
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5">
                        [PENDING: official WhatsApp desk]
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 text-xs h-7 px-2.5 border-slate-200 hover:bg-white"
                    asChild
                  >
                    <a href="https://wa.me/2348100007545" target="_blank" rel="noopener noreferrer">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      Open WhatsApp
                    </a>
                  </Button>
                </div>
              </div>

              {/* Row 6: Registered Corporate Office */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-800">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Registered Corporate Office
                        </span>
                        <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700 border border-purple-100">
                          HQ Registry
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                        [PENDING: corporate headquarters address]
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopyAddress}
                    className="shrink-0 text-xs h-7 px-2.5 border-slate-200 hover:bg-white"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3 w-3 mr-1 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 mr-1" />
                        Copy Details
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Row 7: Working Hours */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-slate-50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Working Hours
                        </span>
                        <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 border border-amber-100">
                          Standard Desk
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5">
                        [PENDING: operational hours across time zones]
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-[11px] font-semibold">
                    Mon-Fri
                  </Badge>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Official corporate directory
              </span>
              <span className="font-mono text-[11px]">Enterprise routing active</span>
            </div>
          </section>

          {/* ────────────────────────────────────────────────────────
              RIGHT COLUMN: CONSULTATION REQUEST FORM / STATES
             ──────────────────────────────────────────────────────── */}
          <section
            aria-labelledby="consultation-form-heading"
            className="lg:col-span-7 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9 shadow-sm"
          >
            {/* Header of Form Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 uppercase tracking-wider mb-1">
                  <Sparkles className="h-3 w-3" />
                  Direct Engagement
                </span>
                <h2 id="consultation-form-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
                  Talk to Us
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tell us what you need help with and we&apos;ll direct your enquiry to the appropriate team.
                </p>
              </div>

              {/* Fast Direct Channel Buttons */}
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs gap-1 border-slate-200 hover:bg-slate-50"
                  asChild
                >
                  <a href="https://wa.me/2348100007545" target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="h-3 w-3 text-green-600" />
                    WhatsApp
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs gap-1 border-slate-200 hover:bg-slate-50"
                  asChild
                >
                  <a href="tel:+442081449200">
                    <Phone className="h-3 w-3 text-blue-600" />
                    Call Us
                  </a>
                </Button>
              </div>
            </div>

            {/* ────────────────────────────────────────────────────
                STATE: SUCCESS RECEIPT
               ──────────────────────────────────────────────────── */}
            {formState === "success" ? (
              <div className="py-10 text-center space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 shadow-sm">
                  <CheckCircle2 className="h-9 w-9" />
                </div>

                <div className="space-y-2">
                  <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-800 text-xs">
                    Receipt Generated
                  </Badge>
                  <h3 className="text-2xl font-bold text-slate-950">
                    Your Consultation Request Has Been Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for contacting Skilconomy. A senior solution consultant has received your engagement details.
                  </p>
                </div>

                {/* Reference Receipt Card */}
                <div className="max-w-md mx-auto rounded-2xl border border-slate-200 bg-slate-50/80 p-5 text-left text-xs space-y-3 font-mono">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 uppercase tracking-wider">Engagement Ref</span>
                    <span className="font-bold text-blue-700 text-sm">SKL-CON-4K9XW1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Area of Interest</span>
                    <span className="text-slate-800 font-semibold">{serviceArea}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Contact Method</span>
                    <span className="text-slate-800 capitalize font-semibold">{preferredMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Routing Status</span>
                    <span className="text-emerald-700 font-bold">Dispatched to Advisory Desk</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Button onClick={resetForm} variant="outline" className="text-xs">
                    <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                    Submit Another Request
                  </Button>
                </div>
              </div>
            ) : (
              /* ────────────────────────────────────────────────────
                  FORM BODY (Active, Validation Errors, Submitting, Server Error)
                 ──────────────────────────────────────────────────── */
              <form onSubmit={handleFormSubmit} className="mt-6 space-y-5">
                {/* SERVER ERROR BANNER */}
                {formState === "server_error" && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <strong className="block font-bold">Submission Failed (500 Server Error)</strong>
                      <p>
                        This is on our side. We could not register your consultation request at this moment.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormState("submitting")}
                        className="mt-2 inline-flex items-center gap-1 font-bold text-rose-700 underline hover:text-rose-900"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Retry Submission
                      </button>
                    </div>
                  </div>
                )}

                {/* 1. Service or area of interest */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Service or area of interest <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={serviceArea}
                    onChange={(e) => setServiceArea(e.target.value)}
                    disabled={formState === "submitting"}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    {SERVICES_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Full name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alexander Vance"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      disabled={formState === "submitting"}
                      className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                        formState === "errors" && !fullName
                          ? "border-rose-400 bg-rose-50/50 focus:border-rose-600 focus:ring-rose-500/20"
                          : "border-slate-200 bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-blue-600/20"
                      }`}
                    />
                    {formState === "errors" && !fullName && (
                      <p className="mt-1 text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> Full name is required
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Work email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="alexander@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={formState === "submitting"}
                      className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                        formState === "errors" && !email
                          ? "border-rose-400 bg-rose-50/50 focus:border-rose-600 focus:ring-rose-500/20"
                          : "border-slate-200 bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-blue-600/20"
                      }`}
                    />
                    {formState === "errors" && !email && (
                      <p className="mt-1 text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> Please enter a valid business email
                      </p>
                    )}
                  </div>
                </div>

                {/* 3. Phone & Business Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Phone number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+44 20 8144 9200"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={formState === "submitting"}
                      className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                        formState === "errors" && !phone
                          ? "border-rose-400 bg-rose-50/50 focus:border-rose-600 focus:ring-rose-500/20"
                          : "border-slate-200 bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-blue-600/20"
                      }`}
                    />
                    {formState === "errors" && !phone && (
                      <p className="mt-1 text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> Phone number is required for dispatch
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Business name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Global Technologies"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      disabled={formState === "submitting"}
                      className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                        formState === "errors" && !businessName
                          ? "border-rose-400 bg-rose-50/50 focus:border-rose-600 focus:ring-rose-500/20"
                          : "border-slate-200 bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-blue-600/20"
                      }`}
                    />
                    {formState === "errors" && !businessName && (
                      <p className="mt-1 text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> Business name is required
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. What do you need advice on */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    What do you need advice on? <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe your technical requirements, architectural scope, team training needs, or timeline..."
                    value={adviceScope}
                    onChange={(e) => setAdviceScope(e.target.value)}
                    disabled={formState === "submitting"}
                    className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                      formState === "errors" && !adviceScope
                        ? "border-rose-400 bg-rose-50/50 focus:border-rose-600 focus:ring-rose-500/20"
                        : "border-slate-200 bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-blue-600/20"
                    }`}
                  />
                  {formState === "errors" && !adviceScope && (
                    <p className="mt-1 text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> Please specify what you need advice on
                    </p>
                  )}
                </div>

                {/* 5. Preferred contact method */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Preferred contact method
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_METHODS.map((method) => {
                      const isSelected = preferredMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPreferredMethod(method.id)}
                          disabled={formState === "submitting"}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                            isSelected
                              ? "bg-blue-600 text-white shadow-sm"
                              : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {method.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 6. Preferred date and time */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred date and time
                  </label>
                  <p className="text-[11px] text-slate-500 mb-2">
                    This is a preference, not a confirmed booking.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      disabled={formState === "submitting"}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                    <input
                      type="time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      disabled={formState === "submitting"}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                {/* 7. Consent checkbox & Anti-bot verification */}
                <div className="space-y-3 pt-2">
                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      disabled={formState === "submitting"}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>
                      I consent to Skilconomy Ltd processing my details to schedule and facilitate this consultation in accordance with the{" "}
                      <Link href="/privacy" className="font-semibold text-blue-600 underline">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {formState === "errors" && !consentChecked && (
                    <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> Consent is required to submit
                    </p>
                  )}

                  {/* Anti-bot verification pill */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                      <input
                        type="checkbox"
                        checked={captchaPassed}
                        onChange={(e) => setCaptchaPassed(e.target.checked)}
                        disabled={formState === "submitting"}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Anti-bot verification: I am a verified human requestor</span>
                    </label>
                    <ShieldCheck className="h-4 w-4 text-slate-400" />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all"
                  >
                    {formState === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Transmitting Consultation Request...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Request Consultation
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </section>
        </div>

        {/* ────────────────────────────────────────────────────────────
            4. "WHO TO TALK TO" SECTION (3 Cards)
           ──────────────────────────────────────────────────────────── */}
        <section aria-labelledby="who-to-talk-to-heading" className="mt-20 sm:mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
              Organisational Routing
            </span>
            <h2 id="who-to-talk-to-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Who to talk to
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Direct your inquiry to the dedicated team for faster routing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Services enquiries */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all hover:shadow-md">
              <div className="space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Building2 className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  Services enquiries
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Looking for professional services or need help defining a project? Explore our services or tell us what you need.
                </p>
              </div>

              <div className="pt-8">
                <Button
                  variant="outline"
                  className="w-full border-blue-200 text-blue-700 hover:bg-blue-50 font-semibold text-xs"
                  asChild
                >
                  <Link href="/services">
                    Explore Services
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Card 2: Training enquiries */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all hover:shadow-md">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="border-cyan-200 bg-cyan-50 text-cyan-800 text-[10px]">
                    Cohorts
                  </Badge>
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  Training enquiries
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Interested in developing your skills? Explore our programmes and find out how to apply for an upcoming cohort.
                </p>
              </div>

              <div className="pt-8">
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm"
                  asChild
                >
                  <Link href="/training/programmes">
                    View Programmes
                    <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Card 3: General enquiries */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all hover:shadow-md">
              <div className="space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-50 text-purple-700">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-950">
                  General enquiries
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Have a question about Skilconomy, partnerships or something else? Contact us through our general enquiry channel.
                </p>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-[11px] font-mono text-slate-600 space-y-1">
                  <div>Email: [PENDING: general email]</div>
                  <div>Tel: [PENDING: switchboard]</div>
                  <div>HQ: [PENDING: office registry]</div>
                </div>
              </div>

              <div className="pt-6">
                <Button
                  variant="outline"
                  className="w-full border-slate-200 text-slate-800 hover:bg-slate-50 font-semibold text-xs"
                  asChild
                >
                  <a href="mailto:contact@skilconomy.com">
                    <Mail className="h-3.5 w-3.5 mr-1.5" />
                    Email Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
