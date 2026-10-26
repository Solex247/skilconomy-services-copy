"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  GraduationCap,
  FlaskConical,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";

export default function EcosystemCardsSection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-slate-100 bg-white py-16 sm:py-20">
      {/* Subtle white-background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[900px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,102,255,0.09), transparent 70%)",
        }}
      />

      <Container className="relative z-10">
        {/* Section heading */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
        >
          <span className="mb-5 inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
            The Skilconomy Ecosystem
          </span>

          <h2 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
            More than a service company.
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            Skilconomy brings technology services, skills development and
            innovation together in one growing ecosystem.
          </p>
        </motion.div>

        {/* Three-pillar composition */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-6"
        >
          {/* PILLAR ONE — DIGITAL SERVICES */}
          <motion.article
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50 p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8 lg:col-span-4"
          >
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Pillar One
              </p>

              <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                Built for Scale
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
                Professional digital engineering, scalable web architectures,
                design systems, and cloud implementations.
              </p>
            </div>

            <Link
              href="/services"
              className="mt-8 flex min-h-[124px] flex-col justify-center rounded-2xl bg-[#1768E8] p-6 text-white shadow-md transition-colors duration-300 hover:bg-[#0755D8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <Layers className="h-6 w-6 text-blue-100" />
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>

              <h4 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-[34px]">
                Digital Services
              </h4>

              <p className="mt-1 text-[11px] font-medium uppercase leading-4 tracking-wide text-blue-100">
                Modular Architecture &amp; Cloud Infrastructure
              </p>
            </Link>
          </motion.article>

          {/* PILLAR TWO — TRAINING */}
          <motion.article
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="group flex min-h-[280px] flex-col rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl lg:col-span-3 lg:self-start"
          >
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
              Pillar Two
            </p>

            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-[36px]">
                  Hands-on Training
                </h3>
              </div>

              <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-[#1768E8]" />
            </div>

            <p className="mt-2 text-xs font-medium text-slate-600">
              Project-first learning pathways
            </p>

            <div className="mt-auto pt-6">
              <div className="mb-3 h-px w-full bg-slate-100" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="h-3 w-3 rounded-full bg-[#1768E8]"
                  aria-hidden="true"
                />
                <span
                  className="h-3 w-3 rounded-full bg-cyan-400"
                  aria-hidden="true"
                />
                <span
                  className="h-3 w-3 rounded-full bg-slate-900"
                  aria-hidden="true"
                />

                <span className="ml-1 text-[11px] text-slate-400">
                  Multi-track cohorts
                </span>
              </div>
            </div>
          </motion.article>

          {/* PILLAR THREE — INNOVATION LABS */}
          <motion.article
            variants={staggerItemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
            className="group relative isolate flex min-h-[380px] flex-col overflow-visible rounded-[26px] p-[1px] transition-shadow duration-300 lg:col-span-5"
          >
            {/* Bright cyan outer glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 -z-10 rounded-[30px] opacity-70 blur-xl transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(135deg, #8BFF38 0%, #D7FF36 35%, #00DFFF 100%)",
              }}
            />

            <div className="relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[25px] bg-[#08A9F5] p-7 text-white sm:p-8">
              {/* Blue tonal variation */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-0"
                style={{
                  background:
                    "linear-gradient(145deg, #08B6FA 0%, #069EF0 100%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                  Pillar Three
                </p>

                <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-slate-800">
                  Innovation
                </span>
              </div>

              <div className="relative z-10 mt-5">
                <div className="mb-3 flex items-center gap-3">
                  <FlaskConical className="h-7 w-7 shrink-0 text-white/90" />
                </div>

                <h3 className="max-w-md text-4xl font-extrabold leading-[0.99] tracking-[-0.045em] sm:text-[46px]">
                  Research-
                  <br />
                  Driven Labs
                </h3>

                <p className="mt-3 max-w-sm text-sm font-medium leading-5 text-white">
                  Exploratory architectures, open protocols, and applied
                  cognitive tools.
                </p>
              </div>

              <div className="relative z-10 mt-auto pt-10">
                <div className="mb-6 h-px w-full bg-sky-700/30" />
              </div>
            </div>
          </motion.article>

        </motion.div>
      </Container>
    </section>
  );
}