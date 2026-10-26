"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

const FAQ_ITEMS = [
  {
    question: "What prior experience do I need to enroll?",
    answer:
      "No prior professional background is strictly required for beginner and intermediate tracks. We look for curiosity, problem-solving determination, and commitment to practice. Advanced tracks include a brief technical diagnostic to ensure proper placement.",
  },
  {
    question: "When does the next cohort start?",
    answer:
      "Our flagship next cohort kicks off on 18th January 2027. Early applications are prioritized for seat reservations, scholarship allocations, and preparatory onboarding materials.",
  },
  {
    question: "Are courses fully online?",
    answer:
      "Yes, all lectures, workshops, code reviews, and mentor office hours take place online in our interactive digital campus with asynchronous collaboration channels and global accessibility.",
  },
  {
    question: "What is the weekly time commitment?",
    answer:
      "Learners typically dedicate 8 to 12 hours per week, including 3 to 4 hours of live mentor-led sessions, code clinics, and self-paced hands-on project sprints.",
  },
  {
    question: "What is the learning format and schedule?",
    answer:
      "Live interactive sessions are held on weekday evenings and Saturday mornings to fit around full-time jobs, university studies, and personal commitments.",
  },
  {
    question: "Are dynamic payment plans available?",
    answer:
      "Yes! We offer flexible 2-part and 3-part installment plans, early-bird tuition discounts, and corporate employer sponsorships to make high-impact technical education accessible.",
  },
  {
    question: "How do live cohort sessions and mentorship work?",
    answer:
      "You collaborate in small squad sizes (1:8 mentor ratio) with dedicated Discord/Slack channels, pair-programming workshops, and weekly 1-on-1 progress reviews with senior industry practitioners.",
  },
];

export default function TrainingFaqSection() {
  // Item 6 (7th item) is expanded by default as shown in the mockup design
  const [openIndex, setOpenIndex] = React.useState<number | null>(6);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative w-full bg-white py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-4xl">
        {/* Section Heading */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
            Everything you need to know about our programmes and process.
          </p>
        </motion.div>

        {/* FAQ Accordion List */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="space-y-3"
        >
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl bg-slate-50/80 border border-slate-200/80 transition-colors hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="flex w-full items-center justify-between p-5 sm:p-6 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066FF]"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 pr-4">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0066FF]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 text-xs sm:text-sm leading-relaxed text-slate-600 border-t border-slate-100/80 font-normal">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
