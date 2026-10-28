"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  Tag,
  Shield,
  Layers,
  Check,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fadeUpVariants } from "@/lib/motion";
import type { ServiceDetail } from "@/types/services";
import { isCampaignActive } from "@/types/services";

interface ServiceRequestFormProps {
  service: ServiceDetail;
}

/* ── State simulator ────────────────────────── */
const STATES = [
  { key: "default", label: "Default Form" },
  { key: "field_errors", label: "Field Errors" },
  { key: "submitting", label: "Submitting" },
  { key: "antibot_failure", label: "Anti-bot Failure" },
  { key: "too_many_attempts", label: "Too Many Attempts" },
  { key: "server_error_banner", label: "Server Error Banner" },
  { key: "service_unavailable", label: "Service Unavailable" },
  { key: "success_receipt", label: "Success Receipt" },
] as const;
type SimState = (typeof STATES)[number]["key"];

function StateSimulatorBar({ active, onSelect }: { active: SimState; onSelect: (s: SimState) => void }) {
  return (
    <aside
      aria-label="Interactive State Simulator"
      className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 sticky top-0 z-30 py-2.5 px-4 shadow-xs"
    >
      <div className="flex items-center gap-3 max-w-7xl mx-auto overflow-x-auto text-xs">
        <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-slate-700 pr-3 border-r border-slate-200 flex items-center gap-1.5 font-mono">
          <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
          STATE SIMULATOR
        </span>
        <div className="flex items-center gap-1.5 flex-nowrap">
          {STATES.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => onSelect(s.key)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                active === s.key
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* ── Success receipt ─────────────────────────── */
function SuccessReceipt({ service, name }: { service: ServiceDetail; name: string }) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center text-center py-16 px-6"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 mb-6 text-emerald-600 shadow-xs">
        <CheckCircle2 className="h-10 w-10" />
      </div>
      <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-800 text-xs mb-3 font-mono">
        Request Reference: SKL-SRV-9Y2K7X
      </Badge>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-2">
        Service Request Received!
      </h2>
      <p className="text-slate-600 max-w-md mb-2 text-sm leading-relaxed">
        Thank you{name ? `, ${name}` : ""}. Your request for{" "}
        <strong className="text-slate-900">{service.title}</strong> has been logged.
      </p>
      <p className="text-xs text-slate-500 max-w-md mb-8 font-mono">
        Our solutions team will evaluate your scope and reply with next steps within 1–2 business days.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button asChild className="rounded-full bg-blue-600 text-white font-bold px-6 py-2.5 text-xs shadow-sm">
          <Link href="/services">Browse more services</Link>
        </Button>
        <Button variant="outline" asChild className="rounded-full border-slate-200 text-slate-700 font-semibold px-6 py-2.5 text-xs">
          <Link href="/">Go to homepage</Link>
        </Button>
      </div>
    </motion.div>
  );
}

export default function ServiceRequestForm({ service }: ServiceRequestFormProps) {
  const [simState, setSimState] = React.useState<SimState>("default");
  const [form, setForm] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    details: "",
    agreed: false,
    turnstileVerified: true,
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const campaignActive = isCampaignActive(service);

  /* Apply sim state effects */
  React.useEffect(() => {
    setErrors({});
    setSubmitting(false);
    setSubmitted(false);
    setServerError(null);

    if (simState === "field_errors") {
      setErrors({
        fullName: "Full name is required.",
        email: "Please enter a valid business email address.",
        phone: "Phone number is required.",
        agreed: "You must agree to the Privacy Policy and Terms.",
      });
    } else if (simState === "submitting") {
      setSubmitting(true);
    } else if (simState === "server_error_banner") {
      setServerError("Something went wrong on our server. Please try again or reach out directly to support.");
    } else if (simState === "too_many_attempts") {
      setServerError("Too many requests from this network. Please wait a few minutes before trying again.");
    } else if (simState === "antibot_failure") {
      setErrors({ captcha: "Security check failed. Please verify that you are human." });
    } else if (simState === "success_receipt") {
      setSubmitted(true);
    }
  }, [simState]);

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Please enter a valid email address.";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!form.agreed) newErrors.agreed = "You must agree to the Privacy Policy and Terms.";
    return newErrors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (simState === "field_errors" || simState === "antibot_failure") return;

    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/service-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, serviceSlug: service.slug, serviceTitle: service.title }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Server error");
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : "Request failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const isUnavailable = simState === "service_unavailable" || !service.isAvailable;

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8FAFC]">
      <StateSimulatorBar active={simState} onSelect={setSimState} />

      <div className="flex-1 pb-20">
        <Container className="max-w-7xl py-10 sm:py-14">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
            <Link href="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            <span>›</span>
            <span className="text-slate-500">{service.category}</span>
            <span>›</span>
            <Link href={`/services/${service.slug}`} className="hover:text-blue-600 transition-colors font-medium">
              {service.title}
            </Link>
            <span>›</span>
            <span className="text-slate-900 font-semibold">Request Service</span>
          </nav>

          {/* Service unavailable state */}
          {isUnavailable && simState !== "default" ? (
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-3xl border border-amber-200 p-10 sm:p-14 text-center max-w-xl mx-auto shadow-sm"
            >
              <AlertCircle className="h-10 w-10 text-amber-500 mx-auto mb-4" />
              <h2 className="text-2xl font-extrabold text-slate-950 mb-2">
                This service is currently unavailable
              </h2>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                We&apos;re not accepting new requests for this service at this time. Please check back soon or explore alternatives.
              </p>
              <Button asChild className="rounded-full bg-blue-600 text-white font-bold px-6 py-2.5 text-xs">
                <Link href="/services">
                  <ArrowLeft className="h-4 w-4 mr-1.5" /> Browse other services
                </Link>
              </Button>
            </motion.div>
          ) : submitted ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs max-w-2xl mx-auto">
              <SuccessReceipt service={service} name={form.fullName} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* ────────────────────────────────────────────────────────
                  LEFT COLUMN: THE SERVICE REQUEST FORM
                 ──────────────────────────────────────────────────────── */}
              <div className="lg:col-span-8">
                <motion.div
                  variants={fadeUpVariants}
                  initial="hidden"
                  animate="visible"
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-9"
                >
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
                    Request a service
                  </h1>
                  <p className="text-sm text-slate-600 mb-8 max-w-xl">
                    Complete the details below to initiate this engagement. Our team will review specifications before any contract or kickoff.
                  </p>

                  {/* Server error banner */}
                  <AnimatePresence>
                    {serverError && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-start gap-3 rounded-2xl bg-rose-50 border border-rose-200 p-4 mb-6"
                      >
                        <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                        <div className="text-xs text-rose-800 space-y-1">
                          <strong className="block font-bold">Submission Notice:</strong>
                          <p>{serverError}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {/* 1. Service locked card */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Service <span className="text-rose-500 font-normal">(required)</span>
                      </label>
                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
                        <div className="flex items-center gap-2.5">
                          <Layers className="h-4 w-4 text-blue-600 shrink-0" />
                          <span className="text-xs sm:text-sm font-bold text-slate-900">
                            {service.title} — {service.category}
                          </span>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="h-7 text-xs border-blue-200 text-blue-700 bg-white hover:bg-blue-50"
                        >
                          <Link href="/services">Change</Link>
                        </Button>
                      </div>
                    </div>

                    {/* 2. Full name */}
                    <div>
                      <label htmlFor="sr-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full name <span className="text-rose-500 font-normal">(required)</span>
                      </label>
                      <input
                        id="sr-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        disabled={submitting}
                        placeholder="e.g. Adebayo Ogunlesi"
                        className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
                          errors.fullName
                            ? "border-rose-300 bg-rose-50/50 focus:border-rose-600"
                            : "border-slate-200 bg-slate-50/60 focus:bg-white focus:border-blue-600"
                        }`}
                      />
                      {errors.fullName && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.fullName}</p>}
                    </div>

                    {/* 3. Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sr-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Email <span className="text-rose-500 font-normal">(required)</span>
                        </label>
                        <input
                          id="sr-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          disabled={submitting}
                          placeholder="e.g. name@enterprise.com"
                          className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
                            errors.email
                              ? "border-rose-300 bg-rose-50/50 focus:border-rose-600"
                              : "border-slate-200 bg-slate-50/60 focus:bg-white focus:border-blue-600"
                          }`}
                        />
                        {errors.email && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="sr-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Phone <span className="text-rose-500 font-normal">(required)</span>
                        </label>
                        <input
                          id="sr-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          disabled={submitting}
                          placeholder="0803 123 4567"
                          className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
                            errors.phone
                              ? "border-rose-300 bg-rose-50/50 focus:border-rose-600"
                              : "border-slate-200 bg-slate-50/60 focus:bg-white focus:border-blue-600"
                          }`}
                        />
                        <p className="text-[10px] text-slate-400 font-mono mt-1">For example 0803 123 4567</p>
                        {errors.phone && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* 4. Business name */}
                    <div>
                      <label htmlFor="sr-business" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Business name <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <input
                        id="sr-business"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        disabled={submitting}
                        placeholder="e.g. Acorn Ventures Ltd"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                      />
                    </div>

                    {/* 5. Tell us what you need */}
                    <div>
                      <label htmlFor="sr-details" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Tell us what you need <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <textarea
                        id="sr-details"
                        rows={4}
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        disabled={submitting}
                        placeholder="Tell us about your project requirements, scope, target goals, or specific timeline preferences..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all resize-none"
                      />
                    </div>

                    {/* 6. Cloudflare Turnstile card */}
                    <div
                      className={`flex items-center justify-between rounded-2xl border p-4 transition-all ${
                        errors.captcha ? "border-rose-300 bg-rose-50" : "border-slate-200 bg-slate-50/70"
                      }`}
                    >
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.turnstileVerified}
                          onChange={(e) => setForm({ ...form, turnstileVerified: e.target.checked })}
                          disabled={submitting}
                          className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className="text-xs font-bold text-slate-800">Cloudflare Turnstile</p>
                          <p className="text-[11px] text-slate-500 font-mono">Protected by Cloudflare, privacy &amp; security verified</p>
                        </div>
                      </label>
                      <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5">
                        PASS : 0X0BC
                      </span>
                    </div>
                    {errors.captcha && <p className="text-[11px] text-rose-600 font-semibold -mt-3">{errors.captcha}</p>}

                    {/* 7. Agreement */}
                    <div className="pt-1">
                      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.agreed}
                          onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
                          disabled={submitting}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>
                          I agree to the{" "}
                          <Link href="/privacy" className="text-blue-600 hover:underline font-semibold">
                            Privacy Policy
                          </Link>{" "}
                          and{" "}
                          <Link href="/terms" className="text-blue-600 hover:underline font-semibold">
                            Terms
                          </Link>
                          .
                        </span>
                      </label>
                      {errors.agreed && <p className="text-[11px] text-rose-600 font-semibold mt-1 ml-6">{errors.agreed}</p>}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-3">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="w-full sm:w-auto min-w-[200px] h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Request"
                        )}
                      </Button>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to service
                      </Link>
                    </div>
                  </form>
                </motion.div>
              </div>

              {/* ────────────────────────────────────────────────────────
                  RIGHT COLUMN: SELECTED SERVICE SUMMARY CARD
                 ──────────────────────────────────────────────────────── */}
              <div className="lg:col-span-4 space-y-6 sticky top-24">
                <div className="rounded-3xl border border-blue-200/90 bg-white p-6 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-blue-600" />
                      Selected Service Summary
                    </span>
                    <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-800 text-[10px] font-bold">
                      Active Spec
                    </Badge>
                  </div>

                  <div>
                    <span className="inline-block rounded-md bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 uppercase tracking-wide mb-2">
                      {service.category}
                    </span>
                    <h2 className="text-base font-extrabold text-slate-950 leading-snug">
                      {service.title}
                    </h2>
                  </div>

                  {/* Fee and Delivery Window */}
                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 font-mono">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">ESTIMATED FEE</p>
                      <p className="text-xs font-bold text-slate-900">₦ [price pending]</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">DELIVERY WINDOW</p>
                      <p className="text-xs font-bold text-blue-600 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> 3 to 5 working days
                      </p>
                    </div>
                  </div>

                  {/* Scope Specifications */}
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                      SCOPE SPECIFICATIONS
                    </p>
                    <ul className="space-y-2 text-xs text-slate-600">
                      <li className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>Turnkey web presence built for enterprise credibility.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>Responsive layout architecture (Mobile &amp; Desktop).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>WCAG 2.1 AA accessibility &amp; semantic structure audit.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>Handover documentation &amp; source code repositories.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Charge Notice Box */}
                  <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-3.5 text-xs text-blue-900 flex items-start gap-2">
                    <span className="font-bold text-blue-600 text-sm">ⓘ</span>
                    <p className="text-[11px] leading-relaxed">
                      You are not charged by submitting this request. All work orders undergo scoping verification prior to commitment.
                    </p>
                  </div>

                  {/* Trust Footer Tags */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Guest request</span>
                    <span>•</span>
                    <span>No account required</span>
                    <span>•</span>
                    <span>Milestone audit</span>
                  </div>
                </div>

                {/* Assurance Card */}
                <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-3">
                    <Shield className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 mb-0.5">
                        Skilconomy Service Assurance
                      </p>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Requests are processed under strict client NDA and non-disclosure standards.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
