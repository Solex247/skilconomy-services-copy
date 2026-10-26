import { notFound } from "next/navigation";
import { getProgrammeBySlug } from "@/lib/api/training";
import WaitlistFormContent from "@/components/sections/training/WaitlistFormContent";

interface WaitlistPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: WaitlistPageProps) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  if (!programme) return { title: "Waitlist — Skilconomy Training" };
  return {
    title: `Join the Waitlist — ${programme.shortTitle} — Skilconomy Training`,
    description: `Reserve your priority notification for the ${programme.shortTitle} January 2027 cohort waitlist.`,
  };
}

export default async function WaitlistPage({ params }: WaitlistPageProps) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);
  if (!programme) notFound();

  // Only programmes in waitlist states should render this page
  const waitlistStates = ["cohort_full", "coming_soon", "in_progress", "completed"];
  if (!waitlistStates.includes(programme.cohortState)) {
    // Redirect open-applications programmes to the apply page
    notFound();
  }

  return <WaitlistFormContent programme={programme} />;
}
