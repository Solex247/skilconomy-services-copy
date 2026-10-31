"use client";

import * as React from "react";
import {
  CalendarCheck,
  BookOpen,
  Briefcase,
  FileCheck2,
  Users2,
  Share2,
  ShoppingBag,
  Megaphone,
  Compass,
} from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  defaultViewport,
} from "@/lib/motion";
import { SKILEMAN_PRODUCT_AREAS, type ProductArea } from "@/lib/config/skileman-config";

const PRODUCT_ICONS: Record<string, React.ElementType> = {
  booking: CalendarCheck,
  skillearn: BookOpen,
  employment: Briefcase,
  "live-contracts": FileCheck2,
  communities: Users2,
  social: Share2,
  commerce: ShoppingBag,
  advertising: Megaphone,
  "professional-discovery": Compass,
};

export default function SkilemanProductAreasSection() {
  return (
    <section className="relative w-full bg-white py-20 sm:py-28 border-b border-[#E0E0E0]">
      <Container className="relative z-10 max-w-6xl">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block rounded-full bg-[#E8EAF6] border border-[#C5CAE9] px-3.5 py-1 text-[11px] font-bold capitalize tracking-wider text-[#1A237E] mb-4">
            PROPOSED DOMAINS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0D0D0D]">
            Planned product areas
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#3D3D3D] leading-relaxed">
            The Skileman platform blueprint outlines nine targeted product domains designed to
            coordinate discovery, learning, enterprise agreements, and digital exchange.
          </p>

          <p className="mt-3 text-[11px] font-mono capitalize tracking-wider text-[#F57C00] bg-[#FFF8F0] border border-[#FFE0B2] rounded-full px-4 py-1 inline-block">
            Notice: All listed capabilities are planned future initiatives and not operational today
          </p>
        </motion.div>

        {/* 9 Product Area Cards Grid */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILEMAN_PRODUCT_AREAS.map((item: ProductArea) => {
            const Icon = PRODUCT_ICONS[item.id] || Compass;

            return (
              <motion.article
                key={item.id}
                variants={staggerItemVariants}
                className="rounded-2xl bg-white border border-[#E0E0E0] p-6 sm:p-7 flex flex-col justify-between hover:border-[#9FA8DA] hover:shadow-md transition-all shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-[#E8EAF6] border border-[#C5CAE9] flex items-center justify-center text-[#1A237E]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8F0] border border-[#FFE0B2] px-2.5 py-0.5 text-[10px] font-bold capitalize tracking-wider text-[#F57C00]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFA726]" />
                      {item.badge}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono capitalize tracking-wider text-[#757575] block mb-1">
                    {item.category}
                  </span>

                  <h3 className="text-xl font-bold text-[#0D0D0D] mb-2 leading-snug">
                    {item.name}
                  </h3>

                  <p className="text-xs font-mono text-[#303F9F] bg-[#E8EAF6] border border-[#C5CAE9] rounded-full-lg p-2.5 mt-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#E0E0E0] flex items-center justify-between text-[10px] text-[#757575]">
                  <span>Architecture Specification</span>
                  <span className="text-[#9FA8DA]">Not live</span>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
