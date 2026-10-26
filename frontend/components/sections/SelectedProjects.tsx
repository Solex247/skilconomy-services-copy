"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

interface ProjectItem {
  tag: string;
  category: string;
  title: string;
  bannerBg: string;
  pillBg: string;
  description: string;
  techStack: string[];
  link: string;
}

const PROJECTS: ProjectItem[] = [
  {
    tag: "FINTECH",
    category: "Client Case Study",
    title: "HyperScale FinCloud",
    bannerBg: "bg-[#0B63E5]",
    pillBg: "bg-white/20 border-white/25 text-white",
    description:
      "Enterprise digital banking middleware handling zero-downtime card transaction reconciliation across 4 jurisdictions.",
    techStack: ["PostgreSQL", "Go", "Kubernetes"],
    link: "/services",
  },
  {
    tag: "EDTECH",
    category: "Ecosystem Product",
    title: "Apex Learn LMS",
    bannerBg: "bg-[#151D2A]",
    pillBg: "bg-white/15 border-white/20 text-white",
    description:
      "Real-time interactive code execution runtime and collaborative student evaluation terminal built for cohort scale.",
    techStack: ["WebAssembly", "React", "WebSockets"],
    link: "/training",
  },
  {
    tag: "WORKFLOW AI",
    category: "Lab Prototype",
    title: "Orbit Flow",
    bannerBg: "bg-[#00E5FF]",
    pillBg: "bg-white/30 border-white/35 text-white",
    description:
      "Multi-agent automation layer syncing requirements from product design directly into continuous integration tickets.",
    techStack: ["Python", "FastAPI", "OpenAI API"],
    link: "/labs",
  },
];

export default function SelectedProjects() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f2f8fc] py-16 sm:py-24 border-b border-slate-100">
      <Container className="relative z-10 max-w-7xl">
        {/* ============================================================
            SECTION HEADER
           ============================================================ */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <div>
            <span className="inline-block rounded-full bg-slate-200 border border-slate-200/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-4">
              SELECTED PROJECTS
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
              Built, tested and explored.
            </h2>
          </div>

          <div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#0066FF] hover:underline"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* ============================================================
            THREE PROJECT CARDS
           ============================================================ */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch"
        >
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={idx}
              variants={staggerItemVariants}
              whileHover={cardHoverMotion}
              className="flex flex-col overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-xs transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Colored Top Banner */}
              <div
                className={`${project.bannerBg} h-48 sm:h-52 p-6 sm:p-7 text-white flex flex-col justify-between`}
              >
                <div>
                  <span
                    className={`inline-block rounded-md border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${project.pillBg}`}
                  >
                    {project.tag}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-white/80 font-medium mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight text-white leading-tight">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Bottom Card Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 bg-white">
                <div>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 font-normal mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mb-8">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <Link
                    href={project.link}
                    className="group/link inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0066FF] hover:underline"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
