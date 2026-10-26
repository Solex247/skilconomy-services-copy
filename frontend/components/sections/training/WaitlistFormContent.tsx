"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Lock,
  Mail,
  Phone,
  Shield,
  User,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { submitWaitlistRequest } from "@/lib/api/training";
import type { ProgrammeDetail } from "@/types/training";

/* ─── Types ─────────────────────────────────────────────────────────────── */
interface FormState {
  fullName: string;
  email: string;
  phone: string;
  agreedToTerms: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  agreedToTerms?: string;
}

type SubmitStatus = "idle" | "submitting" | "success" | "duplicate" | "error";

/* ─── Input component ────────────────────────────────────────────────────── */
function FormInput({
  id,
  label,
  required,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  hint,
  icon: Icon,
}: {
  id: string;
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-bold text-slate-800">
        {label}
        {required && (
          <span className="ml-1 text-[#0066FF] text-[10px] font-semibold">(required)</span>
        )}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] ${
            error
              ? "border-red-400 focus:ring-red-200 focus:border-red-400"
              : "border-slate-200 hover:border-slate-300"
          } ${Icon ? "pr-10" : ""}`}
        />
        {Icon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none">
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      {error && (
        <p className="flex items-center gap-1 text-[10px] text-red-600 font-medium">
          <AlertCircle className="h-3 w-3" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="text-[10px] text-slate-500">{hint}</p>
      )}
    </div>
  );
}

/* ─── Success State ──────────────────────────────────────────────────────── */
function SuccessState({ programme }: { programme: ProgrammeDetail }) {
  return (
    <div className="text-center py-10 px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 mx-auto mb-5">
        <Check className="h-8 w-8 text-emerald-600" />
      </div>
      <h2 className="text-xl font-extrabold text-slate-950 mb-2">
        You&apos;re on the waitlist!
      </h2>
      <p className="text-sm text-slate-600 mb-1">
        Your priority notification has been registered for{" "}
        <span className="font-bold text-[#0066FF]">{programme.shortTitle}</span>,{" "}
        {programme.intake}.
      </p>
      <p className="text-xs text-slate-500 mb-8">
        We will notify you the moment enrollment windows activate. No unsolicited marketing.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href={`/training/programmes/${programme.slug}`}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-2.5 text-xs transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to programme
        </Link>
        <Link
          href="/training/programmes"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold px-5 py-2.5 text-xs shadow-md shadow-blue-500/20 transition-all"
        >
          Explore other programmes
        </Link>
      </div>
    </div>
  );
}

/* ─── Duplicate State ────────────────────────────────────────────────────── */
function DuplicateState({
  programme,
  onReset,
}: {
  programme: ProgrammeDetail;
  onReset: () => void;
}) {
  return (
    <div className="text-center py-10 px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 border border-amber-200 mx-auto mb-5">
        <AlertCircle className="h-8 w-8 text-amber-600" />
      </div>
      <h2 className="text-xl font-extrabold text-slate-950 mb-2">
        Already registered
      </h2>
      <p className="text-sm text-slate-600 mb-1">
        This email address is already on the waitlist for{" "}
        <span className="font-bold text-slate-900">{programme.shortTitle}</span>.
      </p>
      <p className="text-xs text-slate-500 mb-8">
        You will be notified when enrollment opens. No action needed.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-2.5 text-xs transition-all"
        >
          Use a different email
        </button>
        <Link
          href="/training/programmes"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold px-5 py-2.5 text-xs shadow-md shadow-blue-500/20 transition-all"
        >
          Explore other programmes
        </Link>
      </div>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────── */
interface Props {
  programme: ProgrammeDetail;
}

export default function WaitlistFormContent({ programme }: Props) {
  const [form, setForm] = React.useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    agreedToTerms: false,
  });
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<SubmitStatus>("idle");
  const [serverError, setServerError] = React.useState<string>("");

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required.";
    if (!form.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.agreedToTerms) {
      errs.agreedToTerms = "You must agree to the Privacy Policy to continue.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setServerError("");

    try {
      const result = await submitWaitlistRequest({
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || undefined,
        programmeSlug: programme.slug,
        programmeTitle: programme.title,
        cohort: programme.cohortId,
        agreedToTerms: form.agreedToTerms,
      });

      if (result.isDuplicate) {
        setStatus("duplicate");
      } else if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setServerError(result.message || "An unexpected error occurred.");
      }
    } catch (err: unknown) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Failed to submit. Please try again."
      );
    }
  }

  function resetForm() {
    setForm({ fullName: "", email: "", phone: "", agreedToTerms: false });
    setErrors({});
    setStatus("idle");
    setServerError("");
  }

  return (
    <div className="flex-1 flex flex-col bg-[#fafafa]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200/80 py-3">
        <Container className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Link href="/training" className="hover:text-slate-800 transition-colors">Training</Link>
            <span className="text-slate-300">/</span>
            <Link href="/training/programmes" className="hover:text-slate-800 transition-colors">Programmes</Link>
            <span className="text-slate-300">/</span>
            <Link
              href={`/training/programmes/${programme.slug}`}
              className="hover:text-slate-800 transition-colors truncate"
            >
              {programme.shortTitle}
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 font-medium">Waitlist</span>
          </div>
        </Container>
      </div>

      <Container className="max-w-3xl py-10 sm:py-14 flex-1">
        {/* Back link */}
        <Link
          href={`/training/programmes/${programme.slug}`}
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to programme details
        </Link>

        {/* Card */}
        <div className="rounded-[28px] border border-slate-200/90 bg-white shadow-sm overflow-hidden">
          {/* Header */}
          <div className="px-8 pt-8 pb-6 text-center border-b border-slate-100">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-5">
              <Lock className="h-3 w-3" />
              Cohort Waitlist
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight">
              Join the waitlist for{" "}
              <span className="text-[#0066FF]">{programme.shortTitle}</span>,{" "}
              {programme.intake}
            </h1>
            <p className="mt-3 text-sm text-slate-500 max-w-lg mx-auto leading-relaxed">
              Reserve your priority notification for the upcoming cohort. We will notify you
              the moment enrollment windows activate.
            </p>
          </div>

          {/* Cohort Details Banner */}
          <div className="mx-8 mt-6 rounded-2xl border border-slate-200/90 bg-slate-50/60 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200/80">
              <div className="flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-slate-400" />
                <span className="text-xs font-bold text-slate-700">Fixed Cohort Selection</span>
              </div>
              <span className="text-[10px] font-bold text-[#0066FF]">
                ✦ Waitlist Active • Applications Pending
              </span>
            </div>
            <div className="grid grid-cols-2 gap-0 divide-x divide-slate-200/80">
              <div className="p-4">
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                  Programme &amp; Specialisation
                </p>
                <p className="text-xs font-bold text-slate-900">{programme.shortTitle}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {programme.track} &amp; Acquisition (Sample)
                </p>
              </div>
              <div className="p-4">
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                  Intake Window
                </p>
                <p className="text-xs font-bold text-slate-900">{programme.intake}</p>
              </div>
              <div className="p-4 border-t border-slate-200/80">
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                  Delivery Format
                </p>
                <p className="text-xs font-bold text-slate-900">{programme.format}</p>
              </div>
              <div className="p-4 border-t border-slate-200/80">
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                  Liaison Hub / Location
                </p>
                <p className="text-xs font-bold text-slate-900">
                  {programme.liaisonHub ?? "[PENDING: Hub / Virtual]"}
                </p>
              </div>
            </div>
          </div>

          {/* Form / States */}
          {status === "success" ? (
            <SuccessState programme={programme} />
          ) : status === "duplicate" ? (
            <DuplicateState programme={programme} onReset={resetForm} />
          ) : (
            <form onSubmit={handleSubmit} noValidate className="px-8 py-6 space-y-5">
              <FormInput
                id="fullName"
                label="Full name"
                required
                placeholder="Adebayo Ogunlesi"
                value={form.fullName}
                onChange={(v) => setForm((s) => ({ ...s, fullName: v }))}
                error={errors.fullName}
                icon={User}
              />

              <div className="space-y-1.5">
                <FormInput
                  id="email"
                  label="Email"
                  required
                  type="email"
                  placeholder="adebayo.o@enterprise.com"
                  value={form.email}
                  onChange={(v) => setForm((s) => ({ ...s, email: v }))}
                  error={errors.email}
                  icon={Mail}
                />
                {!errors.email && (
                  <p className="text-[10px] text-slate-500 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    We will email you when applications open. No unsolicited marketing.
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <FormInput
                  id="phone"
                  label="Phone"
                  placeholder="e.g. 08031234567"
                  value={form.phone}
                  onChange={(v) => setForm((s) => ({ ...s, phone: v }))}
                  icon={Phone}
                />
                <p className="text-[10px] text-slate-500">
                  For example 0803 123 4567. We only send brief SMS admission alerts.
                </p>
              </div>

              {/* Security & Privacy */}
              <div className="flex items-start gap-3 py-2">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                  <Shield className="h-3.5 w-3.5 text-[#0066FF]" />
                  <span className="font-semibold">Verified Secure Session</span>
                  <span>· CloudFlare Turnstile Protected</span>
                </div>
                <div className="ml-auto">
                  <span className="text-[10px] text-[#0066FF] font-semibold">Privacy Policy</span>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="space-y-1">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-0.5">
                    <input
                      type="checkbox"
                      id="agreedToTerms"
                      checked={form.agreedToTerms}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, agreedToTerms: e.target.checked }))
                      }
                      className="sr-only"
                    />
                    <div
                      className={`h-4 w-4 rounded flex items-center justify-center border transition-all ${
                        form.agreedToTerms
                          ? "bg-[#0066FF] border-[#0066FF]"
                          : errors.agreedToTerms
                          ? "border-red-400 bg-red-50"
                          : "border-slate-300 bg-white group-hover:border-[#0066FF]"
                      }`}
                      onClick={() =>
                        setForm((s) => ({ ...s, agreedToTerms: !s.agreedToTerms }))
                      }
                    >
                      {form.agreedToTerms && <Check className="h-2.5 w-2.5 text-white" />}
                    </div>
                  </div>
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I agree to the{" "}
                    <Link href="/privacy" className="text-[#0066FF] hover:underline font-semibold">
                      Privacy Policy
                    </Link>{" "}
                    and authorise Skilconomy to process my notification preference.
                  </span>
                </label>
                {errors.agreedToTerms && (
                  <p className="flex items-center gap-1 text-[10px] text-red-600 font-medium ml-7">
                    <AlertCircle className="h-3 w-3" />
                    {errors.agreedToTerms}
                  </p>
                )}
              </div>

              {/* Server Error */}
              {status === "error" && serverError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-3">
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-red-800 mb-0.5">Submission failed</p>
                    <p className="text-xs text-red-700">{serverError}</p>
                  </div>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 text-sm transition-all shadow-md shadow-blue-500/20 hover:scale-[1.01] active:scale-[0.99]"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  <>
                    Join Waitlist →
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-slate-400">
                Zero payment required today. Registration reserves any priority allocation order only.
              </p>
            </form>
          )}

          {/* Enterprise & Institutional Liaison footer */}
          <div className="mx-8 mb-8 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0066FF]">
              <Mail className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-900 mb-0.5">
                Enterprise &amp; Institutional Liaison
              </p>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Are you registering seats for teams greater than 10? Contact our corporate admission
                desk.
              </p>
            </div>
            <div className="shrink-0">
              {programme.liaisonEmail ? (
                <a
                  href={`mailto:${programme.liaisonEmail}`}
                  className="text-[10px] font-bold text-[#0066FF] hover:underline"
                >
                  [PENDING: Liaison Email] ↗
                </a>
              ) : (
                <span className="text-[10px] text-slate-400">[PENDING: Liaison Email] ↗</span>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
