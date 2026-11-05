"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

const FAQ_ITEMS = [
  {
    question: "Can I speak to someone before committing?",
    answer:
      "Yes, absolutely. We offer free, no-obligation technical and strategy consultations to discuss your architecture, project scope, timeline, and team configuration before any contractual commitment.",
  },
  {
    question: "Can you customize a package for our exact business needs?",
    answer:
      "Yes. While we provide standardized packages for rapid deployment, most enterprise clients require custom scopes. We tailor every deliverable, milestone, and technology stack to your specific technical and commercial requirements.",
  },
  {
    question: "What information do I need to provide to request a quote?",
    answer:
      "A high-level summary of your project goals, desired timeline, target user base or scale, and any existing tech stack or design preferences. If you have an existing RFP, wireframe, or codebase, you can share that during the initial consultation.",
  },
  {
    question: "How soon can our project start after kickoff?",
    answer:
      "Most projects can mobilize within 3 to 7 business days following scope approval and agreement execution. Dedicated sprints begin immediately with an introductory kickoff workshop and shared repository access.",
  },
];

export default function ServicesFaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative w-full bg-white py-16 sm:py-24 border-b border-slate-100">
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
            Answers to help you choose the right service and understand our workflow.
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
