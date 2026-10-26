"use client";

import * as React from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";


const MEETING_PLATFORMS = [
  { label: "WhatsApp", key: "whatsapp" },
  { label: "Google Meet", key: "gmeet" },
  { label: "Microsoft Teams", key: "teams" },
  { label: "Zoom", key: "zoom" },
  { label: "Phone Call", key: "phone" },
  { label: "Email", key: "email" },
];

export default function ServicesConsultationSection() {
  // Default to empty string so no platform is selected by default
  const [preferredMeeting, setPreferredMeeting] = React.useState<string>("");
  const [consultationDate, setConsultationDate] = React.useState<string>("");
  const [consultationTime, setConsultationTime] = React.useState<string>("");
  const [agreedToTerms, setAgreedToTerms] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section
      id="consultation"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#0B63E5] via-[#0957D1] to-[#0642A8] py-20 sm:py-28 text-white"
    >
      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 40% 25%, rgba(0, 229, 255, 0.25) 0%, transparent 65%)",
        }}
      />

      <Container className="relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* ============================================================
              LEFT COLUMN: HEADLINE & THESIS
             ============================================================ */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-5"
          >
            {/* Cyan Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white mb-6 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              <span>PROJECT CONSULTATION</span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.08]">
              Let’s discuss
              <br />
              your project
            </h2>

            {/* Subtitle */}
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-white/85 font-normal max-w-lg">
              Share what you want to build or achieve. Our engineering and strategy
              team will evaluate requirements and schedule an introductory consultation.
            </p>

            {/* Trust points */}
            <div className="mt-8 space-y-3 text-xs sm:text-sm text-white/90">
              <div className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-cyan-200">
                  ✓
                </span>
                <span>Response guaranteed within 24 business hours</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-cyan-200">
                  ✓
                </span>
                <span>NDA protected discussion &amp; strict confidentiality</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-cyan-200">
                  ✓
                </span>
                <span>Senior technical architects on initial scoping call</span>
              </div>
            </div>
          </motion.div>

          {/* ============================================================
              RIGHT COLUMN: CONSULTATION FORM CARD
             ============================================================ */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-7"
          >
            <div className="rounded-[28px] sm:rounded-[32px] bg-white p-7 sm:p-9 text-slate-900 shadow-2xl shadow-blue-950/30 border border-white/90">

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-2">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950">
                    Consultation Request Received!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Our engineering director will review your
                    project scope and email you within 24 business hours with calendar options.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 text-[#0066FF] px-6 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-blue-100 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  {/* Row 1: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Margaret Grace"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Business email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@company.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company and Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Company name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Tech Solutions"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Approximate budget (USD)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. $5,000 - $15,000"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 3: Service interest dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Service interest / Primary focus <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      defaultValue="fullstack"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                    >
                      <option value="fullstack">Full-Stack Web Application</option>
                      <option value="cloud">Cloud Architecture &amp; DevOps</option>
                      <option value="uiux">UI/UX &amp; Design Systems</option>
                      <option value="brand">Brand Identity &amp; Digital Media</option>
                      <option value="ai">Applied AI Integration &amp; Automation</option>
                      <option value="mobile">Mobile Application Development</option>
                      <option value="audit">Cybersecurity &amp; Performance Audit</option>
                      <option value="custom">Custom Enterprise Architecture</option>
                    </select>
                  </div>

                  {/* Row 4: Project details textarea */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Tell us about your project <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Brief description of what you are building, goals, timeline, and any specific requirements..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                    />
                  </div>

                  {/* Row 5: Preferred way to meet */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Preferred way to meet <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {MEETING_PLATFORMS.map((platform) => {
                        const isSelected = preferredMeeting === platform.key;
                        return (
                          <button
                            key={platform.key}
                            type="button"
                            onClick={() =>
                              setPreferredMeeting((prev) =>
                                prev === platform.key ? "" : platform.key
                              )
                            }
                            className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all outline-none focus:outline-none focus:ring-0 active:outline-none ${isSelected
                                ? "bg-blue-50 border-2 border-[#0066FF] text-[#0066FF] font-bold shadow-xs"
                                : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                              }`}
                          >
                            {platform.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 6: Preferred consultation date and time */}
                  <div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Preferred consultation date (Optional)
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={consultationDate}
                            onChange={(e) => setConsultationDate(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                          />
                        </div>
                      </div>

                      {/* Time */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Preferred consultation time (Optional)
                        </label>
                        <div className="relative">
                          <select
                            value={consultationTime}
                            onChange={(e) => setConsultationTime(e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:bg-white focus:border-[#0066FF] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                          >
                            <option value="">Select a time window...</option>
                            <option value="09:00 - 11:00">09:00 AM – 11:00 AM (Morning)</option>
                            <option value="11:00 - 13:00">11:00 AM – 01:00 PM (Midday)</option>
                            <option value="14:00 - 16:00">02:00 PM – 04:00 PM (Afternoon)</option>
                            <option value="16:00 - 18:00">04:00 PM – 06:00 PM (Late Afternoon)</option>
                            <option value="18:00 - 20:00">06:00 PM – 08:00 PM (Evening)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <span className="block mt-1.5 text-[11px] text-slate-400">
                      * We will confirm exact meeting time and send the calendar invite via email.
                    </span>
                  </div>

                  {/* Row 7: Privacy Policy Checkbox */}
                  <div className="pt-1">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0066FF] focus:ring-[#0066FF]"
                      />
                      <span className="text-[11px] sm:text-xs text-slate-500 leading-normal">
                        I agree to the processing of my contact details for project scoping in
                        accordance with Skilconomy’s Privacy Policy and Terms of Service.
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white py-3.5 text-sm font-semibold shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Request Consultation</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
