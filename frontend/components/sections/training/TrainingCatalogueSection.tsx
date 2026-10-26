"use client";

import * as React from "react";
import Link from "next/link";
import {
  Megaphone,
  Share2,
  Code2,
  Layout,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

const PROGRAMMES = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Master modern growth marketing, search optimization, conversion funnels, paid performance, and campaign analytics.",
    duration: "8 Weeks • Real-world campaigns",
    icon: Megaphone,
    iconColor: "text-[#0066FF]",
    iconBg: "bg-blue-50 border-blue-100",
    slug: "/training/programmes/full-stack-engineering",
    badge: "High Growth",
  },
  {
    id: "branding-social-media",
    title: "Branding and Social Media Management",
    description:
      "Build distinctive brand identities, tone-of-voice systems, content strategies, and social engagement workflows.",
    duration: "8 Weeks • Visual Identity",
    icon: Share2,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-50 border-purple-100",
    slug: "/training/programmes/full-stack-engineering",
    badge: "Creative Hub",
  },
  {
    id: "full-stack-dev",
    title: "Full-Stack Web / App Development",
    description:
      "Architect end-to-end applications with Next.js, TypeScript, REST & GraphQL APIs, Postgres databases, and CI/CD.",
    duration: "16 Weeks • Cohort-Based",
    icon: Code2,
    iconColor: "text-cyan-600",
    iconBg: "bg-cyan-50 border-cyan-100",
    slug: "/training/programmes/full-stack-engineering",
    badge: "Flagship",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Design intuitive user interfaces, wireframes, prototypes, design systems in Figma, and conduct verified user research.",
    duration: "10 Weeks • Design Portfolio",
    icon: Layout,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50 border-emerald-100",
    slug: "/training/programmes/full-stack-engineering",
    badge: "In Demand",
  },
];

interface TrainingCatalogueSectionProps {
  onSelectProgramme?: (programmeTitle: string) => void;
}

export default function TrainingCatalogueSection({
  onSelectProgramme,
}: TrainingCatalogueSectionProps) {
  return (
    <section id="programmes" className="relative w-full bg-[#f2f8fc] py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/70 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
              <Sparkles className="h-3 w-3" />
              <span>FEATURED PROGRAMMES</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
              Find your next learning direction.
            </h2>

            {/* Subtitle */}
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal max-w-xl">
              Explore our digital and engineering programmes crafted for practitioners who want to build real systems.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/training/programmes"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white hover:bg-blue-50/50 text-[#0066FF] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>View all programmes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        {/* 4 Cards Grid */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {PROGRAMMES.map((prog) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.id}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 min-h-[340px] group"
              >
                <div>
                  {/* Top Icon Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${prog.iconBg} ${prog.iconColor} shadow-xs transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-0.5 rounded-full">
                      {prog.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-2.5 group-hover:text-[#0066FF] transition-colors leading-snug">
                    {prog.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                    {prog.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col gap-3">
                  {/* Meta / Duration */}
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{prog.duration}</span>
                  </div>

                  {/* Action Link */}
                  {onSelectProgramme ? (
                    <button
                      type="button"
                      onClick={() => onSelectProgramme(prog.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] group-hover:text-[#0052CC] transition-colors text-left"
                    >
                      <span>Programme details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  ) : (
                    <Link
                      href={prog.slug}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] group-hover:text-[#0052CC] transition-colors"
                    >
                      <span>Programme details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
