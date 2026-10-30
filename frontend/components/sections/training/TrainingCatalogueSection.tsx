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
  BriefcaseBusiness,
  ShieldCheck,
  BarChart3,
  Smartphone,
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
      "Master growth marketing, search engine optimization, conversion funnels, paid advertising, and campaign analytics.",
    duration: "8 Weeks • Real-world campaigns",
    icon: Megaphone,
    iconColor: "text-[#0066FF]",
    iconBg: "bg-blue-50 border-blue-100",
    slug: "/training/programmes/digital-marketing",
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
    slug: "/training/programmes/branding-social-media",
    badge: "Creative Hub",
  },
  {
    id: "full-stack-engineering",
    title: "Full-Stack Web / App Development",
    description:
      "Build end-to-end applications using modern frontend frameworks, TypeScript, APIs, databases, and deployment tools.",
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
      "Design intuitive interfaces, wireframes, prototypes, and design systems while learning user research and usability testing.",
    duration: "10 Weeks • Design Portfolio",
    icon: Layout,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50 border-emerald-100",
    slug: "/training/programmes/ui-ux-design",
    badge: "In Demand",
  },
  // {
  //   id: "mobile-app-development",
  //   title: "Mobile App Development",
  //   description:
  //     "Learn to build responsive mobile applications, work with APIs, manage application state, and prepare apps for deployment.",
  //   duration: "12 Weeks • Practical Projects",
  //   icon: Smartphone,
  //   iconColor: "text-orange-600",
  //   iconBg: "bg-orange-50 border-orange-100",
  //   slug: "/training/programmes/mobile-app-development",
  //   badge: "Mobile Tech",
  // },
  // {
  //   id: "data-analytics",
  //   title: "Data Analytics",
  //   description:
  //     "Turn raw data into actionable insights using spreadsheets, SQL, data visualization, dashboards, and analytical thinking.",
  //   duration: "10 Weeks • Data Projects",
  //   icon: BarChart3,
  //   iconColor: "text-indigo-600",
  //   iconBg: "bg-indigo-50 border-indigo-100",
  //   slug: "/training/programmes/data-analytics",
  //   badge: "Data Skills",
  // },
  // {
  //   id: "cybersecurity-fundamentals",
  //   title: "Cybersecurity Fundamentals",
  //   description:
  //     "Explore network security, common cyber threats, security best practices, risk awareness, and defensive security fundamentals.",
  //   duration: "10 Weeks • Security Labs",
  //   icon: ShieldCheck,
  //   iconColor: "text-red-600",
  //   iconBg: "bg-red-50 border-red-100",
  //   slug: "/training/programmes/cybersecurity-fundamentals",
  //   badge: "Security",
  // },
  // {
  //   id: "digital-project-management",
  //   title: "Digital Project Management",
  //   description:
  //     "Learn project planning, Agile workflows, task management, team collaboration, delivery tracking, and stakeholder communication.",
  //   duration: "8 Weeks • Team Projects",
  //   icon: BriefcaseBusiness,
  //   iconColor: "text-teal-600",
  //   iconBg: "bg-teal-50 border-teal-100",
  //   slug: "/training/programmes/digital-project-management",
  //   badge: "Leadership",
  // },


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
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/70 px-3.5 py-1 text-[11px] font-extrabold capitalize tracking-wider text-[#0066FF] mb-4">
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

                    <span className="text-[10px] font-extrabold capitalize tracking-wider text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-0.5 rounded-full">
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
