import Link from "next/link";
import { ArrowRight, Code, Award, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Training Academy — Industry Tech Programmes",
  description: "Cohort-based tech acceleration programmes, practical software engineering, and verified talent development at Skilconomy.",
};

const tracks = [
  {
    title: "Full-Stack Software Engineering",
    duration: "16 Weeks • Cohort-Based",
    description: "Modern TypeScript, React/Next.js, Python/Django architectures, distributed databases, and automated testing.",
    slug: "full-stack-engineering",
    badge: "Most Popular",
  },
  {
    title: "Cloud Infrastructure & DevOps",
    duration: "12 Weeks • Cohort-Based",
    description: "Linux system administration, Docker containerization, Kubernetes orchestration, CI/CD pipelines, and cloud automation.",
    slug: "cloud-devops",
    badge: "High Demand",
  },
  {
    title: "Applied AI & Data Engineering",
    duration: "14 Weeks • Cohort-Based",
    description: "Data pipeline engineering, LLM application architecture, vector databases, and real-world machine intelligence integration.",
    slug: "applied-ai",
    badge: "Emerging",
  },
];

export default function TrainingPage() {
  return (
    <div className="flex-1 flex flex-col">
      <PageHeader
        badge={<Badge variant="accent">Skilconomy Academy</Badge>}
        title="Industry-Aligned Tech Training"
        description="Accelerate your practical engineering capabilities with cohort-based learning, direct mentor reviews, and production capstone projects."
      >
        <Button asChild>
          <Link href="/training/programmes">
            Browse All Programmes
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </Button>
      </PageHeader>

      {/* Philosophy Section */}
      <Section spacing="default" background="surface" className="border-b border-[var(--border)]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)]">
                <Code className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--foreground)]">Real-World Codebases</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Learn through practical pull requests, code reviews, and enterprise architectural standards.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--foreground)]">Selective Acceptance Flow</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Candidates are evaluated for commitment, with activated student accounts granted upon verified cohort admission.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--foreground)]">Verified Portfolio</h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Graduate with verified, production-grade applications that demonstrate tangible technical competence.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Featured Tracks */}
      <Section spacing="default">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                Flagship Programmes
              </h2>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Curated learning journeys designed in partnership with active engineering practitioners.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/training/programmes">View Full Catalogue</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tracks.map((track) => (
              <Card key={track.slug} className="flex flex-col justify-between hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{track.duration}</Badge>
                    <Badge variant="accent">{track.badge}</Badge>
                  </div>
                  <CardTitle className="text-lg">{track.title}</CardTitle>
                  <CardDescription className="text-xs pt-1 leading-relaxed">
                    {track.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="border-t border-[var(--border)] pt-4">
                  <Button variant="outline" className="w-full justify-between" asChild>
                    <Link href={`/training/programmes/${track.slug}`}>
                      <span>Programme Details</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
