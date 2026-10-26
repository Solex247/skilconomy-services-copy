"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/layout/Container";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  cardHoverMotion,
  defaultViewport,
} from "@/lib/motion";

// SVG placeholder article thumbnail
function ArticleThumbnail({
  color1,
  color2,
  category,
}: {
  color1: string;
  color2: string;
  category: string;
}) {
  return (
    <div
      className="relative h-44 w-full rounded-xl overflow-hidden flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, ${color1}, ${color2})` }}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 300 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="30" y="30" width="240" height="116" rx="10" fill="white" opacity="0.3" />
        <rect x="50" y="50" width="60" height="40" rx="6" fill="white" opacity="0.4" />
        <rect x="130" y="50" width="120" height="8" rx="4" fill="white" opacity="0.5" />
        <rect x="130" y="68" width="90" height="8" rx="4" fill="white" opacity="0.3" />
        <rect x="50" y="105" width="200" height="6" rx="3" fill="white" opacity="0.4" />
        <rect x="50" y="120" width="160" height="6" rx="3" fill="white" opacity="0.3" />
      </svg>
      {/* Category badge */}
      <div className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
        {category}
      </div>
      {/* Draft badge */}
      <div className="absolute top-3 right-3 rounded-full bg-slate-900/70 px-2.5 py-0.5 text-[10px] font-bold text-white">
        Sample
      </div>
    </div>
  );
}

const FILTER_TABS = ["All", "Business", "Training", "Technology", "Career updates"];

const ARTICLES = [
  {
    title: "[PENDING: article title]",
    category: "Business",
    date: "October 2026",
    author: "Marcus Chen [Sample]",
    summary:
      "A structural evaluation of contemporary delivery models and operational standards across digital enterprises at scale.",
    thumbnail: { color1: "#3b82f6", color2: "#6366f1" },
  },
  {
    title: "[PENDING: article title]",
    category: "Training",
    date: "October 2026",
    author: "Soare Arhiva [Sample]",
    summary:
      "A structural evaluation of contemporary delivery models and operational standards across digital enterprises.",
    thumbnail: { color1: "#10b981", color2: "#06b6d4" },
  },
  {
    title: "[PENDING: article title]",
    category: "Technology",
    date: "October 2026",
    author: "Tariq Al-Mansoor [Sample]",
    summary:
      "End-to-end evaluation of contemporary acquisitions, delivery models and operational standards across digital.",
    thumbnail: { color1: "#6366f1", color2: "#8b5cf6" },
  },
  {
    title: "[PENDING: article title]",
    category: "Career updates",
    date: "October 2026",
    author: "Amara Okafor [Sample]",
    summary:
      "A structural evaluation of contemporary delivery models and operational standards across digital enterprises.",
    thumbnail: { color1: "#f59e0b", color2: "#ef4444" },
  },
  {
    title: "[PENDING: article title]",
    category: "Technology",
    date: "September 2026",
    author: "Darrell Larcisse [Sample]",
    summary:
      "A structural evaluation of contemporary delivery models and operational standards across digital enterprises.",
    thumbnail: { color1: "#0ea5e9", color2: "#14b8a6" },
  },
  {
    title: "[PENDING: article title]",
    category: "Training",
    date: "September 2026",
    author: "Li Wei [Sample]",
    summary:
      "End-to-end evaluation of contemporary acquisitions, delivery models and operational standards across digital.",
    thumbnail: { color1: "#8b5cf6", color2: "#3b82f6" },
  },
];

export default function InsightsArticlesSection() {
  const [activeFilter, setActiveFilter] = React.useState("All");
  const [showAll, setShowAll] = React.useState(false);

  const filtered = React.useMemo(() => {
    if (activeFilter === "All") return ARTICLES;
    return ARTICLES.filter((a) => a.category === activeFilter);
  }, [activeFilter]);

  const displayed = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="articles" className="relative w-full bg-white py-12 sm:py-16 border-t border-slate-100">
      <Container className="relative z-10 max-w-6xl">
        {/* Filter Tabs + Section label */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mb-10 sm:mb-12"
        >
          {/* Scrollable filter row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveFilter(tab);
                  setShowAll(false);
                }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-all duration-200 ${
                  activeFilter === tab
                    ? "bg-[#0066FF] text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200/60"
                }`}
              >
                {tab}
              </button>
            ))}

            <div className="ml-auto shrink-0 text-xs text-slate-400 font-medium whitespace-nowrap">
              {filtered.length} results
            </div>
          </div>

          {/* Section heading */}
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
            Latest Insights
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
            Recent publications and research perspectives.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayed.map((article, idx) => (
              <motion.div
                key={`${article.category}-${idx}`}
                variants={staggerItemVariants}
                whileHover={cardHoverMotion}
                className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:border-blue-200 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Thumbnail */}
                <div className="p-4 pb-0">
                  <ArticleThumbnail
                    color1={article.thumbnail.color1}
                    color2={article.thumbnail.color2}
                    category={article.category}
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-3 flex-1">
                  <h3 className="text-base font-bold tracking-tight text-slate-900 group-hover:text-[#0066FF] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-500 flex-1">
                    {article.summary}
                  </p>

                  {/* Author + date + read link */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center text-white text-[9px] font-black shrink-0">
                        {article.author.split(" ")[0][0]}
                        {article.author.split(" ")[1]?.[0]}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-800 leading-none">
                          {article.author}
                        </p>
                        <p className="text-[10px] text-slate-400">{article.date}</p>
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load More */}
        {filtered.length > 6 && !showAll && (
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-10 flex flex-col items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-6 py-2.5 text-xs font-bold transition-colors shadow-xs"
            >
              <ChevronDown className="h-4 w-4" />
              <span>Load more Insights</span>
            </button>
            <p className="text-[11px] text-slate-400">
              Showing {displayed.length} of {filtered.length} total items
            </p>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
