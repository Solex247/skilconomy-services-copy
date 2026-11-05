"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  Gamepad2,
  Bot,
  Brain,
  GitBranch,
  ArrowRight,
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

const VENTURES = [
  {
    id: "sci-run",
    title: "Sci Run",
    tagline: "Gamified sports fitness & wellness tracking engine",
    category: "Venture",
    status: "Active",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    statusDot: "bg-emerald-500",
    icon: Activity,
    bannerBg: "from-emerald-50 to-teal-100/60",
    iconColor: "text-emerald-600",
    description:
      "Next-generation fitness experience connecting physical activity with digital incentives, verifiable milestones, and real-time telemetry.",
    actionText: "Learn more",
    href: "/contact?subject=Sci%20Run",
  },
  {
    id: "game-hub",
    title: "Skilconomy Game-hub",
    tagline: "Interactive educational gamification suite",
    category: "Venture",
    status: "Prototyping",
    statusColor: "bg-amber-50 text-amber-800 border-amber-200/80",
    statusDot: "bg-amber-500",
    icon: Gamepad2,
    bannerBg: "from-amber-50 to-orange-100/60",
    iconColor: "text-amber-600",
    description:
      "Engaging digital games exploring interactive learning models, gamified coding challenges, and multiplayer competitive mechanics.",
    actionText: "Read technical overview",
    href: "/contact?subject=Skilconomy%20Game-hub",
  },
  {
    id: "ai-automation",
    title: "AI and Business Automation Systems",
    tagline: "Autonomous enterprise operational workflows",
    category: "Venture",
    status: "Prototyping",
    statusColor: "bg-purple-50 text-purple-700 border-purple-200/80",
    statusDot: "bg-purple-500",
    icon: Bot,
    bannerBg: "from-purple-50 to-indigo-100/60",
    iconColor: "text-purple-600",
    description:
      "Specialized LLM agent frameworks for automated finance reconciliation, document classification, and autonomous customer operations.",
    actionText: "Read technical overview",
    href: "/contact?subject=AI%20Automation",
  },
  {
    id: "human-productivity",
    title: "Human Productivity Research",
    tagline: "Cognitive load & workplace velocity metrics",
    category: "Research",
    status: "Research",
    statusColor: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    statusDot: "bg-indigo-500",
    icon: Brain,
    bannerBg: "from-indigo-50 to-blue-100/60",
    iconColor: "text-indigo-600",
    description:
      "Empirical research studying developer focus, cognitive flow states, and toolchain efficiency in distributed software engineering squads.",
    actionText: "Explore research paper",
    href: "/contact?subject=Productivity%20Research",
  },
  {
    id: "workflow-engine",
    title: "Autonomous Workflow Engine [Sample]",
    tagline: "Self-optimizing DAG execution pipeline",
    category: "Product",
    status: "Prototyping",
    statusColor: "bg-amber-50 text-amber-800 border-amber-200/80",
    statusDot: "bg-amber-500",
    icon: GitBranch,
    bannerBg: "from-orange-50 to-amber-100/60",
    iconColor: "text-orange-600",
    description:
      "Automated event triggers, decision trees, and distributed background processing architectures designed for fault-tolerant executions.",
    actionText: "Read technical overview",
    href: "/contact?subject=Workflow%20Engine",
  },
];

import { getLabsStatusConfig } from "@/lib/api/content";
import type { LabsProject, LabsStatus } from "@/types/content";

interface LabsVenturesSectionProps {
  ventures?: LabsProject[];
}

const VENTURE_VISUALS: Record<string, { icon: React.ElementType; bannerBg: string; iconColor: string }> = {
  "sci-run": {
    icon: Activity,
    bannerBg: "from-emerald-50 to-teal-100/60",
    iconColor: "text-emerald-600",
  },
  "game-hub": {
    icon: Gamepad2,
    bannerBg: "from-amber-50 to-orange-100/60",
    iconColor: "text-amber-600",
  },
  "ai-automation": {
    icon: Bot,
    bannerBg: "from-purple-50 to-indigo-100/60",
    iconColor: "text-purple-600",
  },
  "human-productivity": {
    icon: Brain,
    bannerBg: "from-indigo-50 to-blue-100/60",
    iconColor: "text-indigo-600",
  },
  "workflow-engine": {
    icon: GitBranch,
    bannerBg: "from-orange-50 to-amber-100/60",
    iconColor: "text-orange-600",
  },
};

export default function LabsVenturesSection({ ventures: propVentures }: LabsVenturesSectionProps) {
  // Merge prop ventures or fallback
  const items = (propVentures && propVentures.length > 0) ? propVentures : VENTURES;
  return (
    <section id="ventures" className="relative w-full bg-[#fafafa] py-16 sm:py-24 border-t border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="max-w-2xl text-left"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/70 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0066FF] mb-4">
              <Sparkles className="h-3 w-3" />
              <span>APPLIED RESEARCH &amp; VENTURES</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-slate-950 leading-tight">
              Our ventures
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
              Internal products, prototypes, and applied research coming from our working laboratories.
            </p>
          </motion.div>

          <div className="shrink-0">
            <Link
              href="/labs/status"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-blue-50/70 hover:bg-blue-100/70 text-[#0066FF] px-5 py-2.5 text-xs font-bold transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View Status Monitor</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* 5 Ventures Grid (3 on top row, 2 on second row centered/spanning) */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((v) => {
            const visuals = VENTURE_VISUALS[v.id] || {
              icon: Sparkles,
              bannerBg: "from-blue-50 to-indigo-100/60",
              iconColor: "text-blue-600",
            };
            const Icon = visuals.icon;
            const statusConfig = getLabsStatusConfig(v.status as LabsStatus);
            const statusColor = v.statusColor || statusConfig.colorClass;
            const statusDot = v.statusDot || statusConfig.dotClass;
            const bannerBg = visuals.bannerBg;
            const iconColor = visuals.iconColor;
            return (
              <motion.div
                key={v.id}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div>
                  {/* Top Illustrated Banner */}
                  <div
                    className={`h-32 w-full bg-gradient-to-br ${bannerBg} flex items-center justify-center relative p-4`}
                  >
                    <div className="h-12 w-12 rounded-2xl bg-white shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Icon className={`h-6 w-6 ${iconColor}`} />
                    </div>
                    <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-white/80 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-slate-600">
                      {v.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Status Pill */}
                    <div className="mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusColor}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
                        <span>{statusConfig.label}</span>
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-[#0066FF] transition-colors mb-1">
                      {v.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      {v.tagline}
                    </p>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-slate-500 font-normal">
                      {v.description}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0 border-t border-slate-100 mt-2">
                  <Link
                    href={v.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] group-hover:text-[#0052CC] transition-colors pt-4"
                  >
                    <span>{v.actionText}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
