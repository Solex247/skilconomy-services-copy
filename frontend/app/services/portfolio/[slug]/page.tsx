import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Container } from "@/components/layout/Container";
import CaseStudyDetailContent from "@/components/sections/portfolio/CaseStudyDetailContent";
import { getCaseStudyBySlug, getAllCaseStudies } from "@/lib/data/portfolio-data";

interface CaseStudyPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found — Skilconomy Services",
      description: "The requested case study could not be located in the portfolio archive.",
    };
  }

  return {
    title: `${caseStudy.title} — Case Study | Skilconomy Services`,
    description: caseStudy.summary,
    openGraph: {
      title: `${caseStudy.title} — Skilconomy Services`,
      description: caseStudy.summary,
      type: "article",
    },
  };
}

export async function generateStaticParams() {
  const all = getAllCaseStudies();
  return all.map((item) => ({
    slug: item.slug,
  }));
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  // Variant C: Not Found State
  if (!caseStudy) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-32 px-4 bg-slate-50 text-center">
        <Container className="max-w-md">
          <div className="h-16 w-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-6 border border-slate-200">
            <FileQuestion className="h-8 w-8" />
          </div>

          <span className="text-[11px] font-mono capitalize tracking-widest text-slate-400 block mb-2">
            Status 404
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">
            We could not find this case study.
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed mb-8">
            The project record you are searching for might have been updated, archived, or is
            currently awaiting official publication.
          </p>

          <Link
            href="/services/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white px-7 py-3 text-xs sm:text-sm font-bold capitalize tracking-wider shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>
        </Container>
      </div>
    );
  }

  return <CaseStudyDetailContent caseStudy={caseStudy} />;
}
