"use client";

import * as React from "react";
import { GitBranch, Briefcase, GraduationCap, FlaskConical, Globe, Zap, Cpu, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { fadeUpVariants, defaultViewport } from "@/lib/motion";

interface NodeItem {
  id: string;
  label: string;
  category: "input" | "hub" | "engine" | "outcome";
  icon: React.ElementType;
  description: string;
  pillColor: string;
}

const NODES: NodeItem[] = [
  {
    id: "skills",
    label: "Skills",
    category: "input",
    icon: Users,
    description: "Verified human capability & continuous talent development",
    pillColor: "border-[#80CBC4] text-[#00695C] bg-[#E0F2EE]",
  },
  {
    id: "businesses",
    label: "Businesses",
    category: "input",
    icon: Briefcase,
    description: "Real-world commercial demands, projects & delivery mandates",
    pillColor: "border-[#9FA8DA] text-[#1A237E] bg-[#E8EAF6]",
  },
  {
    id: "technology",
    label: "Technology",
    category: "input",
    icon: Cpu,
    description: "Modern software architecture, cloud platforms & applied AI",
    pillColor: "border-[#B39DDB] text-[#4527A0] bg-[#EDE7F6]",
  },
];

const ENGINES = [
  {
    name: "Training",
    tagline: "Skilconomy Academy",
    role: "Cultivating hands-on developer capability",
    icon: GraduationCap,
    href: "/training",
    color: "from-[#E8EAF6] to-[#E0F2EE] border-[#9FA8DA]",
    iconColor: "text-[#1A237E]",
  },
  {
    name: "Services",
    tagline: "Enterprise Delivery Hub",
    role: "Delivering real client solutions & projects",
    icon: Briefcase,
    href: "/services",
    color: "from-[#E8EAF6] to-white border-[#9FA8DA]",
    iconColor: "text-[#303F9F]",
  },
  {
    name: "Labs",
    tagline: "Exploration & Incubation",
    role: "Incubating experimental ventures & AI tools",
    icon: FlaskConical,
    href: "/labs",
    color: "from-[#EDE7F6] to-white border-[#B39DDB]",
    iconColor: "text-[#4527A0]",
  },
];

export default function SkilemanEcosystemDiagram() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full bg-[#F5F5F5] py-20 sm:py-28 border-b border-[#E0E0E0] overflow-hidden">
      {/* Background tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(26, 35, 126, 0.04) 0%, transparent 60%)",
        }}
      />

      <Container className="relative z-10 max-w-6xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EAF6] border border-[#C5CAE9] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E] mb-4">
            <GitBranch className="h-3 w-3" />
            STRATEGIC ALIGNMENT
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D0D0D]">
            How it connects to Skilconomy
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#3D3D3D] leading-relaxed">
            Skileman serves as the macro flagship unifying our foundational pillars — Services,
            Training, and Labs — into an overarching ecosystem for global human productivity.
          </p>
        </motion.div>

        {/* ============================================================
            ECOSYSTEM DIAGRAM (RESPONSIVE & ACCESSIBLE)
           ============================================================ */}
        <div className="relative rounded-3xl bg-white border border-[#E0E0E0] p-6 sm:p-10 lg:p-12 shadow-sm">
          {/* Top Layer: 3 Foundational Pillars (Skills, Businesses, Technology) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className={`rounded-2xl border p-5 transition-all ${node.pillColor}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-9 w-9 rounded-full-lg bg-white/70 flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[10px] capitalize tracking-wider text-[#757575] block font-mono">
                        Pillar
                      </span>
                      <h4 className="text-base font-bold text-[#0D0D0D] leading-tight">
                        {node.label}
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs text-[#3D3D3D] leading-relaxed">
                    {node.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Connective Visual Bridge (Three contributing Skilconomy areas) */}
          <div className="my-8 relative">
            <div className="text-center mb-6">
              <span className="text-[11px] font-mono capitalize tracking-widest text-[#757575] bg-[#F5F5F5] px-4 py-1.5 rounded-full border border-[#E0E0E0]">
                Contributing Skilconomy Engines
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ENGINES.map((engine) => {
                const Icon = engine.icon;
                return (
                  <div
                    key={engine.name}
                    className={`rounded-xl border bg-linear-to-b p-5 relative overflow-hidden transition-all ${engine.color}`}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className={`h-4 w-4 ${engine.iconColor}`} />
                      <span className="text-xs font-bold text-[#0D0D0D] capitalize tracking-wider">
                        {engine.name}
                      </span>
                      <span className="text-[9px] text-[#757575] font-mono ml-auto">
                        Skilconomy
                      </span>
                    </div>
                    <p className="text-xs text-[#0D0D0D] font-medium">
                      {engine.tagline}
                    </p>
                    <p className="text-[11px] text-[#3D3D3D] mt-1">
                      {engine.role}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Central Hub: SKILEMAN FLAGSHIP INITIATIVE */}
          <div className="mt-8 pt-8 border-t border-[#E0E0E0] relative">
            <div className="max-w-2xl mx-auto text-center">
              <motion.div
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.015, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-2xl bg-linear-to-r from-[#E8EAF6] via-white to-[#E0F2EE] border-2 border-[#1A237E]/30 p-6 sm:p-8 shadow-md"
              >
                {/* Central Badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-[#1A237E] border border-[#1A237E] px-3.5 py-1 text-[11px] font-extrabold capitalize tracking-widest text-white mb-3">
                  <Zap className="h-3 w-3" />
                  FLAGSHIP ARCHITECTURE
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] tracking-tight">
                  Skileman
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-[#3D3D3D] leading-relaxed max-w-lg mx-auto">
                  The overarching macro platform coordinating professional discovery, verified talent,
                  work, learning, and enterprise contracts into an integrated ecosystem.
                </p>

                {/* Arrow down to outcome */}
                <div className="mt-5 flex justify-center">
                  <div className="h-6 w-0.5 bg-linear-to-b from-[#1A237E] to-transparent" />
                </div>

                {/* Ultimate Outcome: Global Human Productivity */}
                <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#1A237E] border border-[#1A237E] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg">
                  <Globe className="h-4 w-4 text-white" />
                  <span>Global Human Productivity</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Clarification Notice */}
          <div className="mt-8 text-center">
            <p className="text-[11px] text-[#757575] font-mono">
              Conceptual narrative diagram. Illustrates strategic alignment without implying technical integration across all areas.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
