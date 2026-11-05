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
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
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
    <div className="w-full bg-slate-950/90 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-30 py-2 px-4">
      <div className="flex items-center gap-3 max-w-7xl mx-auto overflow-x-auto">
        <span className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-500 pr-2 border-r border-slate-700">
          State Simulator
        </span>
        <div className="flex items-center gap-1.5 flex-nowrap">
          {STATES.map((s) => (
            <button
              key={s.key}
              onClick={() => onSelect(s.key)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                active === s.key
                  ? "bg-[#0066FF] text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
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
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 border-2 border-emerald-200 mb-6">
        <CheckCircle2 className="h-10 w-10 text-emerald-500" />
      </div>
      <h2 className="text-2xl font-extrabold text-slate-950 mb-2">Request Received!</h2>
      <p className="text-slate-600 max-w-sm mb-2">
        Thank you{name ? `, ${name}` : ""}. Your request for <span className="font-semibold">{service.title}</span> has been submitted successfully.
      </p>
      <p className="text-sm text-slate-500 max-w-sm mb-8">
        Our team will review your requirements and contact you within 1–2 business days to schedule the scoping call.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] text-white font-bold px-6 py-3 text-sm hover:bg-[#0052CC] transition-colors"
        >
          Browse more services
        </Link>
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 text-slate-700 font-semibold px-6 py-3 text-sm hover:bg-slate-50 transition-colors"
        >
          Back to service
        </Link>
      </div>
    </motion.div>
  );
}

/* ── Main form ───────────────────────────────── */
export default function ServiceRequestForm({ service }: ServiceRequestFormProps) {
  const [simState, setSimState] = React.useState<SimState>("default");
  const [form, setForm] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    details: "",
    agreed: false,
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
        email: "Please enter a valid email address.",
        phone: "Phone number is required.",
      });
    } else if (simState === "submitting") {
      setSubmitting(true);
    } else if (simState === "server_error_banner") {
      setServerError("Something went wrong on our end. Please try again or contact support.");
    } else if (simState === "too_many_attempts") {
      setServerError("Too many requests. Please wait a few minutes before trying again.");
    } else if (simState === "antibot_failure") {
      setErrors({ captcha: "Security check failed. Please complete the verification." });
    } else if (simState === "success_receipt") {
      setSubmitted(true);
    }
  }, [simState]);

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email address.";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!form.agreed) newErrors.agreed = "You must agree to the Privacy Policy and Terms.";
    return newErrors;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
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
    <div className="flex-1 flex flex-col">
      <StateSimulatorBar active={simState} onSelect={setSimState} />

      <div className="bg-[#f9fafb] flex-1">
        <Container className="max-w-7xl py-10 sm:py-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
            <Link href="/services" className="hover:text-[#0066FF] transition-colors">Services</Link>
            <span>›</span>
            <Link href={`/services/${service.slug}`} className="hover:text-[#0066FF] transition-colors">
              {service.title}
            </Link>
            <span>›</span>
            <span className="text-slate-900 font-semibold">Request Service</span>
          </nav>

          {/* Service unavailable state */}
          {isUnavailable && simState !== "default" ? (
            <motion.div variants={fadeUpVariants} initial="hidden" animate="visible"
              className="bg-white rounded-2xl border border-amber-200 p-10 text-center"
            >
              <AlertCircle className="h-10 w-10 text-amber-400 mx-auto mb-4" />
              <h2 className="text-xl font-extrabold text-slate-950 mb-2">This service is currently unavailable</h2>
              <p className="text-slate-500 text-sm mb-6">We&apos;re not accepting new requests for this service at this time. Please check back soon or explore alternatives.</p>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] text-white font-bold px-6 py-3 text-sm">
                <ArrowLeft className="h-4 w-4" /> Browse other services
              </Link>
            </motion.div>
          ) : submitted ? (
            <div className="bg-white rounded-2xl border border-slate-200">
              <SuccessReceipt service={service} name={form.fullName} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* ── Form column ── */}
              <div className="lg:col-span-2">
                <motion.div variants={fadeUpVariants} initial="hidden" animate="visible"
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8"
                >
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-1">
                    Request a service
                  </h1>
                  <p className="text-sm text-slate-500 mb-8">
                    Complete the details below to initiate this engagement. Our team will review specifications before any contract or kickoff.
                  </p>

                  {/* Server error banner */}
                  <AnimatePresence>
                    {serverError && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                        className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 p-4 mb-6"
                      >
                        <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700">{serverError}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {/* Service locked */}
                    <div>
                      <label className="block text-xs font-bold text-[#0066FF] mb-1.5">Service <span className="text-red-500">(required)</span></label>
                      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                        <span className="text-sm font-semibold text-slate-700 flex-1">{service.title} — {service.category}</span>
                        <Link href={`/services/${service.slug}`} className="text-xs font-bold text-[#0066FF] hover:underline">Change</Link>
                      </div>
                    </div>

                    {/* Full name */}
                    <div>
                      <label htmlFor="sr-fullName" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full name <span className="text-red-500">(required)</span>
                      </label>
                      <input
                        id="sr-fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Adebayo Ogunlesi"
                        className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 ${
                          errors.fullName ? "border-red-300 bg-red-50" : "border-slate-200 bg-white focus:border-[#0066FF]"
                        }`}
                      />
                      {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sr-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Email <span className="text-red-500">(required)</span>
                        </label>
                        <input
                          id="sr-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="e.g. name@enterprise.com"
                          className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 ${
                            errors.email ? "border-red-300 bg-red-50" : "border-slate-200 bg-white focus:border-[#0066FF]"
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="sr-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Phone <span className="text-red-500">(required)</span>
                        </label>
                        <input
                          id="sr-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="0803 123 4567"
                          className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 ${
                            errors.phone ? "border-red-300 bg-red-50" : "border-slate-200 bg-white focus:border-[#0066FF]"
                          }`}
                        />
                        <p className="text-[10px] text-slate-400 mt-1">For example: 0803 123 4567</p>
                        {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Business name */}
                    <div>
                      <label htmlFor="sr-business" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Business name <span className="text-slate-400">(optional)</span>
                      </label>
                      <input
                        id="sr-business"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        placeholder="e.g. Acorn Ventures Ltd"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                    </div>

                    {/* Details */}
                    <div>
                      <label htmlFor="sr-details" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Tell us what you need <span className="text-slate-400">(optional)</span>
                      </label>
                      <textarea
                        id="sr-details"
                        rows={4}
                        value={form.details}
                        onChange={(e) => setForm({ ...form, details: e.target.value })}
                        placeholder="Tell us about your project requirements, scope, target goals, or specific timeline preferences..."
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all resize-none"
                      />
                    </div>

                    {/* Captcha placeholder */}
                    <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                      errors.captcha ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"
                    }`}>
                      <Shield className="h-5 w-5 text-slate-400 shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-slate-700">Cloudflare Turnstile</p>
                        <p className="text-[10px] text-slate-400">Protected by Cloudflare, privacy & security verified</p>
                      </div>
                      {!errors.captcha && (
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                          PASS · DONE
                        </span>
                      )}
                    </div>
                    {errors.captcha && <p className="text-xs text-red-600 -mt-3">{errors.captcha}</p>}

                    {/* Agree */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={form.agreed}
                          onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0066FF] focus:ring-[#0066FF]"
                        />
                        <span className="text-xs text-slate-600">
                          I agree to the{" "}
                          <Link href="/privacy" className="text-[#0066FF] hover:underline font-semibold">Privacy Policy</Link>
                          {" "}and{" "}
                          <Link href="/terms" className="text-[#0066FF] hover:underline font-semibold">Terms</Link>
                        </span>
                      </label>
                      {errors.agreed && <p className="text-xs text-red-600 mt-1 ml-7">{errors.agreed}</p>}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold px-7 py-3 text-sm transition-colors shadow-md shadow-blue-500/20"
                      >
                        {submitting ? (
                          <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                        ) : (
                          "Submit Request"
                        )}
                      </button>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors font-semibold"
                      >
                        <ArrowLeft className="h-4 w-4" /> Back to service
                      </Link>
                    </div>
                  </form>
                </motion.div>
              </div>

              {/* ── Sidebar: service summary ── */}
              <div>
                <motion.div variants={fadeUpVariants} initial="hidden" animate="visible"
                  className="bg-white rounded-2xl border border-[#0066FF]/20 shadow-xs p-5 sticky top-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-900">Selected Service Summary</h3>
                    {service.isAvailable && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                        <CheckCircle2 className="h-3 w-3" /> Active Spec
                      </span>
                    )}
                  </div>

                  <span className="inline-block rounded-md bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#0066FF] uppercase tracking-wide mb-2">
                    {service.category}
                  </span>
                  <h2 className="text-base font-extrabold text-slate-950 leading-snug mb-4">{service.title}</h2>

                  <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-slate-100">
                    <div>
                      <p className="text-[10px] font-semibold text-slate-500 mb-0.5">Estimated Fee</p>
                      {service.priceMode === "campaign" && service.campaign && campaignActive ? (
                        <>
                          <p className="text-sm font-extrabold text-slate-900">{service.campaign.promoPrice}</p>
                          <p className="text-[10px] text-slate-400 line-through">{service.campaign.regularPrice}</p>
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5 mt-1">
                            <Tag className="h-2 w-2" /> {service.campaign.offerEndsText}
                          </span>
                        </>
                      ) : (
                        <p className="text-sm font-extrabold text-slate-900">
                          {service.priceMode === "custom_quote" ? "Custom quote" : service.priceDisplay}
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold text-slate-500 mb-0.5">Delivery Window</p>
                      <p className="text-sm font-bold text-[#0066FF] flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {service.deliveryPillText}
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Scope Specifications</p>
                  <ul className="space-y-2 mb-4">
                    {service.summaryDeliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#0066FF] shrink-0 mt-0.5" /> {d}
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl bg-blue-50/60 border border-blue-100 p-3">
                    <p className="text-[11px] text-blue-800/80 leading-relaxed">
                      <span className="font-bold">You are not charged by submitting this request.</span>{" "}
                      All work orders undergo scoping verification prior to commitment.
                    </p>
                  </div>

                  <p className="mt-4 text-[10px] text-slate-400 text-center leading-relaxed">
                    <span className="font-semibold">Skilconomy Service Assurance:</span> Requests are processed under strict client NDA and non-disclosure standards.
                  </p>
                </motion.div>
              </div>
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
