"use client";

import * as React from "react";
import { X, CheckCircle, Sparkles, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { submitTrainingApplication } from "@/lib/api/training";

interface TrainingApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrack?: string;
  defaultProgramme?: string;
}

const PROGRAMMES_OPTIONS = [
  "Digital Marketing",
  "Branding and Social Media Management",
  "Full-Stack Web / App Development",
  "UI/UX Design",
  "Cloud Infrastructure & DevOps",
  "Applied AI & Data Engineering",
];

export default function TrainingApplyModal({
  isOpen,
  onClose,
  initialTrack,
  defaultProgramme,
}: TrainingApplyModalProps) {
  const [selectedTrack, setSelectedTrack] = React.useState(
    initialTrack || defaultProgramme || "Digital Marketing"
  );
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [experienceLevel, setExperienceLevel] = React.useState("Beginner");
  const [note, setNote] = React.useState("");
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [submissionError, setSubmissionError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (initialTrack) {
      setSelectedTrack(initialTrack);
    }
  }, [initialTrack]);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setIsSubmitted(false);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmissionError(null);

    try {
      await submitTrainingApplication({
        programme: selectedTrack,
        fullName,
        email,
        phone,
        experienceLevel,
        note,
        cohort: "January 2027",
      });
      setIsSubmitted(true);
    } catch {
      setSubmissionError(
        "We could not submit your application. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg rounded-[28px] bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 z-10 my-8 text-left"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {isSubmitted ? (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 mb-4 border border-emerald-200">
                  <CheckCircle className="h-8 w-8 stroke-[2.2]" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Application Submitted!
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-sm">
                  We have emailed you a link to track your application.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 rounded-full bg-[#0066FF] text-white px-7 py-3 text-sm font-bold shadow-md hover:bg-[#0052CC] transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200/60 px-3 py-1 text-[11px] font-extrabold capitalize tracking-wider text-[#0066FF] mb-2">
                    <Sparkles className="h-3 w-3" />
                    <span>JANUARY 2027 COHORT</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    Apply for Admission
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Take the first step toward project-driven tech excellence.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {submissionError && (
                    <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
                      {submissionError}
                    </p>
                  )}

                  {/* Track selection */}
                  <div>
                    <label className="block text-xs font-bold capitalize tracking-wider text-slate-700 mb-1.5">
                      Select Programme Track *
                    </label>
                    <select
                      value={selectedTrack}
                      onChange={(e) => setSelectedTrack(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0066FF] focus:bg-white focus:outline-none transition-colors"
                    >
                      {PROGRAMMES_OPTIONS.map((track) => (
                        <option key={track} value={track}>
                          {track}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold capitalize tracking-wider text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Johnson"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066FF] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-bold capitalize tracking-wider text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066FF] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold capitalize tracking-wider text-slate-700 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+234 or +1 ..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066FF] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Experience Level */}
                  <div>
                    <label className="block text-xs font-bold capitalize tracking-wider text-slate-700 mb-1.5">
                      Current Experience Level
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Beginner", "Intermediate", "Advanced"].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setExperienceLevel(level)}
                          className={`rounded-xl border py-2 text-xs font-bold transition-all ${experienceLevel === level
                            ? "border-[#0066FF] bg-blue-50 text-[#0066FF]"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                            }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional Note */}
                  <div>
                    <label className="block text-xs font-bold capitalize tracking-wider text-slate-700 mb-1.5">
                      Goals &amp; Motivation (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="What are you hoping to build or achieve?"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066FF] focus:bg-white focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full flex items-center justify-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white py-3.5 text-sm font-bold shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
                    >
                      {isLoading ? (
                        <span>Submitting Application...</span>
                      ) : (
                        <>
                          <span>Submit Cohort Application</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
