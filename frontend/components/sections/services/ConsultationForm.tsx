"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Shield,
  Phone,
  Mail,
  MessageCircle,
  Video,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants } from "@/lib/motion";
import type { ServiceDetail } from "@/types/services";

interface ConsultationFormProps {
  services: ServiceDetail[];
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

/* ── What happens next sidebar ───────────────── */
const NEXT_STEPS = [
  {
    num: 1,
    title: "We review your requirements",
    desc: "An experienced service advisor evaluates your situation and aligns capability options.",
  },
  {
    num: 2,
    title: "Direct outreach via your preferred channel",
    desc: "We reach out via WhatsApp, phone call, or email as designated in your preference.",
  },
  {
    num: 3,
    title: "Clear, zero-obligation scoping",
    desc: "Discuss strategic scope, recommended paths, deliverables, and exact transparent estimates.",
  },
];

const CONTACT_METHODS = [
  { key: "whatsapp", label: "WhatsApp", Icon: MessageCircle },
  { key: "phone", label: "Phone call", Icon: Phone },
  { key: "callback", label: "Callback", Icon: Phone },
  { key: "meet", label: "Google Meet", Icon: Video },
  { key: "email", label: "Email", Icon: Mail },
] as const;

/* ── Success receipt ─────────────────────────── */
function SuccessReceipt({ name }: { name: string }) {
  return (
    <motion.div variants={fadeUpVariants} initial="hidden" animate="visible"
      className="flex flex-col items-center text-center py-16 px-6"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 border-2 border-emerald-200 mb-6">
        <CheckCircle2 className="h-10 w-10 text-emerald-500" />
      </div>
      <h2 className="text-2xl font-extrabold text-slate-950 mb-2">Consultation Received!</h2>
      <p className="text-slate-600 max-w-sm mb-2">
        Thank you{name ? `, ${name}` : ""}. Your consultation request has been submitted.
      </p>
      <p className="text-sm text-slate-500 max-w-sm mb-8">
        An advisor will reach out via your preferred contact method within 1–2 business days.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] text-white font-bold px-6 py-3 text-sm hover:bg-[#0052CC] transition-colors">
          Browse services
        </Link>
        <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-slate-200 text-slate-700 font-semibold px-6 py-3 text-sm hover:bg-slate-50 transition-colors">
          Go to homepage
        </Link>
      </div>
    </motion.div>
  );
}

export default function ConsultationForm({ services }: ConsultationFormProps) {
  const [simState, setSimState] = React.useState<SimState>("default");
  const [form, setForm] = React.useState({
    serviceInterest: "",
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    needs: "",
    contactMethod: "whatsapp" as string,
    preferredDate: "",
    preferredWindow: "",
    agreed: false,
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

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
        needs: "Please describe what you need advice on.",
      });
    } else if (simState === "submitting") {
      setSubmitting(true);
    } else if (simState === "server_error_banner") {
      setServerError("Something went wrong. Please try again or contact support.");
    } else if (simState === "too_many_attempts") {
      setServerError("Too many requests. Please wait a few minutes before trying again.");
    } else if (simState === "antibot_failure") {
      setErrors({ captcha: "Security check failed. Please complete the verification." });
    } else if (simState === "success_receipt") {
      setSubmitted(true);
    }
  }, [simState]);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email address.";
    if (!form.phone.trim()) e.phone = "Phone number is required.";
    if (!form.needs.trim()) e.needs = "Please describe what you need advice on.";
    if (!form.agreed) e.agreed = "You must agree to the Privacy Policy and Terms.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }
    setErrors({});
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/consultation-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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

  const isUnavailable = simState === "service_unavailable";

  return (
    <div className="flex-1 flex flex-col">
      <StateSimulatorBar active={simState} onSelect={setSimState} />

      <div className="bg-[#f9fafb] flex-1">
        <Container className="max-w-7xl py-10 sm:py-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
            <Link href="/services" className="hover:text-[#0066FF] transition-colors">Services</Link>
            <span>›</span>
            <span className="text-slate-900 font-semibold">Request a Consultation</span>
          </nav>

          {isUnavailable ? (
            <motion.div variants={fadeUpVariants} initial="hidden" animate="visible"
              className="bg-white rounded-2xl border border-amber-200 p-10 text-center"
            >
              <AlertCircle className="h-10 w-10 text-amber-400 mx-auto mb-4" />
              <h2 className="text-xl font-extrabold text-slate-950 mb-2">Consultations temporarily unavailable</h2>
              <p className="text-slate-500 text-sm mb-6">Our advisory team is currently at capacity. Please check back soon.</p>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] text-white font-bold px-6 py-3 text-sm">
                <ArrowLeft className="h-4 w-4" /> Browse services
              </Link>
            </motion.div>
          ) : submitted ? (
            <div className="bg-white rounded-2xl border border-slate-200">
              <SuccessReceipt name={form.fullName} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* ── Form column ── */}
              <div className="lg:col-span-2">
                <motion.div variants={fadeUpVariants} initial="hidden" animate="visible"
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8"
                >
                  {/* Trust pills */}
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    {["Guest submission", "No account required", "Direct advisory intake"].map((t) => (
                      <span key={t} className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 rounded-full px-2.5 py-1">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" /> {t}
                      </span>
                    ))}
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-1">
                    Request a consultation
                  </h1>
                  <p className="text-sm text-slate-500 mb-8">
                    Not sure which service you need? Tell us about your situation and our team will get in touch.
                  </p>

                  {/* Server error */}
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
                    {/* Service interest */}
                    <div>
                      <label htmlFor="c-service" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Service or area of interest <span className="text-slate-400">(optional)</span>
                      </label>
                      <select
                        id="c-service"
                        value={form.serviceInterest}
                        onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      >
                        <option value="">Not sure yet (General consultation)</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.slug}>{s.title}</option>
                        ))}
                      </select>
                    </div>

                    {/* Full name */}
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full name <span className="text-red-500">(required)</span>
                      </label>
                      <input
                        id="c-name" type="text" value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 ${
                          errors.fullName ? "border-red-300 bg-red-50" : "border-slate-200 bg-white focus:border-[#0066FF]"
                        }`}
                      />
                      {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Email address <span className="text-red-500">(required)</span>
                        </label>
                        <input
                          id="c-email" type="email" value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="name@example.com"
                          className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 ${
                            errors.email ? "border-red-300 bg-red-50" : "border-slate-200 bg-white focus:border-[#0066FF]"
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Phone number <span className="text-red-500">(required)</span>
                        </label>
                        <input
                          id="c-phone" type="tel" value={form.phone}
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
                      <label htmlFor="c-business" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Business name <span className="text-slate-400">(optional)</span>
                      </label>
                      <input
                        id="c-business" type="text" value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        placeholder="Acme Technologies Ltd"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                    </div>

                    {/* Needs */}
                    <div>
                      <label htmlFor="c-needs" className="block text-xs font-bold text-slate-700 mb-1.5">
                        What do you need advice on? <span className="text-red-500">(required)</span>
                      </label>
                      <textarea
                        id="c-needs" rows={4} value={form.needs}
                        onChange={(e) => setForm({ ...form, needs: e.target.value })}
                        placeholder="Briefly describe your objectives, challenges, or current stage..."
                        className={`w-full rounded-xl border px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 resize-none ${
                          errors.needs ? "border-red-300 bg-red-50" : "border-slate-200 bg-white focus:border-[#0066FF]"
                        }`}
                      />
                      {errors.needs && <p className="text-xs text-red-600 mt-1">{errors.needs}</p>}
                    </div>

                    {/* Contact method */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">
                        Preferred contact method <span className="text-red-500">(required)</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_METHODS.map(({ key, label, Icon }) => {
                          const isSelected = form.contactMethod === key;
                          return (
                            <button
                              key={key} type="button"
                              onClick={() => setForm({ ...form, contactMethod: key })}
                              className={`flex flex-col items-center gap-1.5 rounded-xl border px-4 py-3 text-xs font-semibold transition-all ${
                                isSelected
                                  ? "border-[#0066FF] bg-[#0066FF] text-white shadow-sm"
                                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#0066FF]"
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preferred date & window */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-date" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Preferred date and time <span className="text-slate-400">(optional)</span>
                        </label>
                        <input
                          id="c-date" type="date" value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">This is a preference, not a confirmed booking.</p>
                      </div>
                      <div>
                        <label htmlFor="c-window" className="block text-xs font-bold text-slate-700 mb-1.5">
                          &nbsp;
                        </label>
                        <select
                          id="c-window" value={form.preferredWindow}
                          onChange={(e) => setForm({ ...form, preferredWindow: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                        >
                          <option value="">Select general window</option>
                          <option value="morning">Morning (8am–12pm)</option>
                          <option value="afternoon">Afternoon (12pm–5pm)</option>
                          <option value="evening">Evening (5pm–8pm)</option>
                        </select>
                      </div>
                    </div>

                    {/* Captcha */}
                    <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${
                      errors.captcha ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"
                    }`}>
                      <Shield className="h-5 w-5 text-slate-400 shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-slate-700">Cloudflare Turnstile</p>
                        <p className="text-[10px] text-slate-400">Protected by Cloudflare, privacy & security verified</p>
                      </div>
                      {!errors.captcha && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    {errors.captcha && <p className="text-xs text-red-600 -mt-3">{errors.captcha}</p>}

                    {/* Agree */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox" checked={form.agreed}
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
                        type="submit" disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold px-7 py-3 text-sm transition-colors shadow-md shadow-blue-500/20"
                      >
                        {submitting ? (
                          <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                        ) : (
                          "Request Consultation"
                        )}
                      </button>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors font-semibold"
                      >
                        <ArrowLeft className="h-4 w-4" /> Back to Services
                      </Link>
                    </div>
                  </form>
                </motion.div>
              </div>

              {/* ── Sidebar ── */}
              <div>
                <motion.div variants={fadeUpVariants} initial="hidden" animate="visible"
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sticky top-6"
                >
                  <h3 className="text-sm font-extrabold text-slate-950 mb-5 flex items-center gap-2">
                    <span className="text-[#0066FF]">↗</span> What happens next?
                  </h3>
                  <ol className="space-y-5 mb-6">
                    {NEXT_STEPS.map((step) => (
                      <li key={step.num} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0066FF] text-white text-[11px] font-extrabold">
                          {step.num}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{step.title}</p>
                          <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">{step.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="rounded-xl bg-blue-50/60 border border-blue-100 p-3 mb-4">
                    <div className="flex items-start gap-2">
                      <Shield className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-blue-900 mb-0.5">Skilconomy Service Assurance</p>
                        <p className="text-[11px] text-blue-700 leading-relaxed">
                          Requests are processed under strict client confidentiality and non-disclosure standards.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/services"
                    className="flex items-center justify-between text-xs font-semibold text-[#0066FF] hover:underline"
                  >
                    <span>Looking for a specific listed service?<br />Browse the Service Catalogue instead</span>
                    <span>→</span>
                  </Link>
                </motion.div>
              </div>
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
