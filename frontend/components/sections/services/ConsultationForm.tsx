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
  PhoneCall,
  Check,
  Lock,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  { key: "callback", label: "Callback", Icon: PhoneCall },
  { key: "meet", label: "Google Meet", Icon: Video },
  { key: "email", label: "Email", Icon: Mail },
] as const;

/* ── Success receipt ─────────────────────────── */
function SuccessReceipt({ name }: { name: string }) {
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
      <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-800 text-xs mb-3">
        Receipt Reference: SKL-CON-4K9XW1
      </Badge>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-2">
        Consultation Request Received!
      </h2>
      <p className="text-slate-600 max-w-sm mb-2 text-sm leading-relaxed">
        Thank you{name ? `, ${name}` : ""}. Your consultation request has been submitted to the advisory desk.
      </p>
      <p className="text-xs text-slate-500 max-w-sm mb-8 font-mono">
        An advisor will reach out via your preferred contact method within 1–2 business days.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button asChild className="rounded-full bg-blue-600 text-white font-bold px-6 py-2.5 text-xs shadow-sm">
          <Link href="/services">Browse services</Link>
        </Button>
        <Button variant="outline" asChild className="rounded-full border-slate-200 text-slate-700 font-semibold px-6 py-2.5 text-xs">
          <Link href="/">Go to homepage</Link>
        </Button>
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
    turnstileVerified: true,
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
        agreed: "You must agree to the Privacy Policy and Terms.",
      });
    } else if (simState === "submitting") {
      setSubmitting(true);
    } else if (simState === "server_error_banner") {
      setServerError("Something went wrong on our server. Please try again or contact our support team.");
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
    if (!form.needs.trim()) newErrors.needs = "Please describe what you need advice on.";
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
      const res = await fetch("/api/consultation", {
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
    <div className="flex-1 flex flex-col min-h-screen bg-[#F8FAFC]">
      <StateSimulatorBar active={simState} onSelect={setSimState} />

      <div className="flex-1 pb-20">
        <Container className="max-w-7xl py-10 sm:py-14">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
            <Link href="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">Request a Consultation</span>
          </nav>

          {isUnavailable ? (
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-3xl border border-amber-200 p-10 sm:p-14 text-center max-w-xl mx-auto shadow-sm"
            >
              <AlertCircle className="h-10 w-10 text-amber-500 mx-auto mb-4" />
              <h2 className="text-2xl font-extrabold text-slate-950 mb-2">
                Consultations Temporarily Unavailable
              </h2>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                Our advisory desk is currently undergoing scheduled maintenance or at maximum capacity. Please browse our existing service catalogue.
              </p>
              <Button asChild className="rounded-full bg-blue-600 text-white font-bold px-6 py-2.5 text-xs">
                <Link href="/services">
                  <ArrowLeft className="h-4 w-4 mr-1.5" /> Browse services
                </Link>
              </Button>
            </motion.div>
          ) : submitted ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xs max-w-2xl mx-auto">
              <SuccessReceipt name={form.fullName} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* ────────────────────────────────────────────────────────
                  LEFT COLUMN: THE CONSULTATION FORM
                 ──────────────────────────────────────────────────────── */}
              <div className="lg:col-span-8">
                <motion.div
                  variants={fadeUpVariants}
                  initial="hidden"
                  animate="visible"
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-9"
                >
                  {/* Top Notice Tag */}
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 font-mono">
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                      Guest submission • No account required • Direct advisory intake
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2">
                    Request a consultation
                  </h1>
                  <p className="text-sm text-slate-600 mb-8 max-w-xl">
                    Not sure which service you need? Tell us about your situation and our team will get in touch.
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
                    {/* 1. Service interest */}
                    <div>
                      <label htmlFor="c-service" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Service or area of interest <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <select
                        id="c-service"
                        value={form.serviceInterest}
                        onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                        disabled={submitting}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                      >
                        <option value="">Not sure yet (General consultation)</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.slug}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 2. Full name */}
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full name <span className="text-rose-500 font-normal">(required)</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        disabled={submitting}
                        placeholder="e.g. Alex Morgan"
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
                        <label htmlFor="c-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Email address <span className="text-rose-500 font-normal">(required)</span>
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          disabled={submitting}
                          placeholder="name@example.com"
                          className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
                            errors.email
                              ? "border-rose-300 bg-rose-50/50 focus:border-rose-600"
                              : "border-slate-200 bg-slate-50/60 focus:bg-white focus:border-blue-600"
                          }`}
                        />
                        {errors.email && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Phone number <span className="text-rose-500 font-normal">(required)</span>
                        </label>
                        <input
                          id="c-phone"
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
                      <label htmlFor="c-business" className="block text-xs font-bold text-slate-700 mb-1.5">
                        Business name <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <input
                        id="c-business"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        disabled={submitting}
                        placeholder="Acme Technologies Ltd"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
                      />
                    </div>

                    {/* 5. What do you need advice on? */}
                    <div>
                      <label htmlFor="c-needs" className="block text-xs font-bold text-slate-700 mb-1.5">
                        What do you need advice on? <span className="text-rose-500 font-normal">(required)</span>
                      </label>
                      <textarea
                        id="c-needs"
                        rows={4}
                        value={form.needs}
                        onChange={(e) => setForm({ ...form, needs: e.target.value })}
                        disabled={submitting}
                        placeholder="Briefly describe your objectives, challenges, or current stage..."
                        className={`w-full rounded-xl border px-4 py-2.5 text-xs sm:text-sm text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600/20 resize-none ${
                          errors.needs
                            ? "border-rose-300 bg-rose-50/50 focus:border-rose-600"
                            : "border-slate-200 bg-slate-50/60 focus:bg-white focus:border-blue-600"
                        }`}
                      />
                      {errors.needs && <p className="text-[11px] text-rose-600 font-semibold mt-1">{errors.needs}</p>}
                    </div>

                    {/* 6. Preferred contact method */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">
                        Preferred contact method <span className="text-rose-500 font-normal">(required)</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                        {CONTACT_METHODS.map(({ key, label, Icon }) => {
                          const isSelected = form.contactMethod === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setForm({ ...form, contactMethod: key })}
                              disabled={submitting}
                              className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold transition-all ${
                                isSelected
                                  ? "border-blue-600 bg-blue-50/80 text-blue-700 shadow-xs ring-1 ring-blue-600"
                                  : "border-slate-200 bg-slate-50/60 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900"
                              }`}
                            >
                              <Icon className={`h-4 w-4 ${isSelected ? "text-blue-600" : "text-slate-500"}`} />
                              <span className="text-[11px] font-medium">{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 7. Preferred date & window */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-date" className="block text-xs font-bold text-slate-700 mb-1.5">
                          Preferred date and time <span className="text-slate-400 font-normal">(optional)</span>
                        </label>
                        <input
                          id="c-date"
                          type="date"
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          disabled={submitting}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none transition-all"
                        />
                        <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1 font-mono">
                          <span>ⓘ</span> This is a preference, not a confirmed booking.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="c-window" className="block text-xs font-bold text-slate-700 mb-1.5 opacity-0 pointer-events-none sm:opacity-100">
                          Window
                        </label>
                        <select
                          id="c-window"
                          value={form.preferredWindow}
                          onChange={(e) => setForm({ ...form, preferredWindow: e.target.value })}
                          disabled={submitting}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-2 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none transition-all"
                        >
                          <option value="">Select general window</option>
                          <option value="morning">Morning (8am–12pm)</option>
                          <option value="afternoon">Afternoon (12pm–5pm)</option>
                          <option value="evening">Evening (5pm–8pm)</option>
                        </select>
                      </div>
                    </div>

                    {/* 8. Cloudflare Turnstile card */}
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
                      <Shield className="h-4 w-4 text-slate-400" />
                    </div>
                    {errors.captcha && <p className="text-[11px] text-rose-600 font-semibold -mt-3">{errors.captcha}</p>}

                    {/* 9. Agreement */}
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
                          "Request Consultation"
                        )}
                      </Button>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Services
                      </Link>
                    </div>
                  </form>
                </motion.div>
              </div>

              {/* ────────────────────────────────────────────────────────
                  RIGHT COLUMN: WHAT HAPPENS NEXT, ASSURANCE & CATALOGUE LINK
                 ──────────────────────────────────────────────────────── */}
              <div className="lg:col-span-4 space-y-6 sticky top-24">
                {/* What happens next */}
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
                  <h3 className="text-sm font-bold text-slate-950 flex items-center gap-2">
                    <span className="text-blue-600">↗</span> What happens next?
                  </h3>
                  <ol className="space-y-4">
                    {NEXT_STEPS.map((step) => (
                      <li key={step.num} className="flex items-start gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                          {step.num}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{step.title}</p>
                          <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">{step.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Assurance Card */}
                <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs">
                  <div className="flex items-start gap-3">
                    <Lock className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 mb-0.5">
                        Skilconomy Service Assurance
                      </p>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Requests are processed under strict client confidentiality and non-disclosure standards.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Catalogue Link Card */}
                <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs">
                  <Link
                    href="/services"
                    className="flex items-center justify-between text-xs font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>
                      <span className="text-slate-400 text-[11px] block font-normal">Looking for a specific listed service?</span>
                      Browse the Service Catalogue instead
                    </span>
                    <span className="text-base font-bold ml-2">→</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </Container>
      </div>
    </div>
  );
}
