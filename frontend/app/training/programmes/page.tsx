import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Award, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const allProgrammes = [
  {
    slug: "full-stack-engineering",
    title: "Full-Stack Software Engineering",
    duration: "16 Weeks",
    format: "Cohort-Based",
    level: "Intermediate",
    description: "Deep dive into TypeScript, Next.js, Django REST Framework, PostgreSQL, Redis, and automated testing.",
    highlights: ["Clean Architecture & Design Patterns", "State Management & React Server Components", "RESTful & Async API Design", "End-to-End Capstone Project"],
    status: "Applications Open",
  },
  {
    slug: "cloud-devops",
    title: "Cloud Infrastructure & DevOps",
    duration: "12 Weeks",
    format: "Cohort-Based",
    level: "Intermediate to Advanced",
    description: "Master modern containerization, Kubernetes clusters, infrastructure as code with Terraform, and zero-downtime CI/CD.",
    highlights: ["Linux Server Administration", "Docker & Multi-Stage Builds", "Kubernetes Ingress & Secrets", "GitHub Actions Automation"],
    status: "Upcoming Cohort",
  },
  {
    slug: "applied-ai",
    title: "Applied AI & Data Engineering",
    duration: "14 Weeks",
    format: "Cohort-Based",
    level: "Intermediate",
    description: "Build robust AI-powered software systems, integrate large language models, implement vector databases, and construct data ingestion pipelines.",
    highlights: ["RAG Architecture & Embeddings", "Vector Databases (pgvector/Pinecone)", "Model Evaluation & Guardrails", "Data Streaming with Kafka/Redis"],
    status: "Applications Open",
  },
  {
    slug: "backend-mastery",
    title: "Backend Systems & High-Throughput Engineering",
    duration: "10 Weeks",
    format: "Cohort-Based",
    level: "Advanced",
    description: "Focus exclusively on distributed systems, transaction safety, database optimization, caching strategies, and concurrency models.",
    highlights: ["PostgreSQL Query Optimization", "Distributed Caching & Concurrency", "Event-Driven Message Queues", "API Security & Rate Limiting"],
    status: "Upcoming Cohort",
  },
];

export const metadata = {
  title: "All Programmes — Skilconomy Training",
  description: "Browse all industry software engineering and cloud training programmes.",
};

export default function ProgrammesPage() {
  return (
    <div className="flex-1 flex flex-col">
      <PageHeader
        badge={<Badge variant="outline">Curriculum Directory</Badge>}
        title="Training Programmes"
        description="Structured, mentor-led engineering tracks designed to build tangible, demonstrable technical execution."
      >
        <Button variant="outline" size="sm" asChild>
          <Link href="/training">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Academy Overview
          </Link>
        </Button>
      </PageHeader>

      <Section spacing="default">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allProgrammes.map((programme) => (
              <Card key={programme.slug} className="flex flex-col justify-between hover:border-[var(--brand-primary)]/40 transition-all">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <Badge variant={programme.status === "Applications Open" ? "success" : "outline"}>
                      {programme.status}
                    </Badge>
                    <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{programme.duration}</span>
                      <span>•</span>
                      <Award className="h-3.5 w-3.5" />
                      <span>{programme.level}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{programme.title}</CardTitle>
                  <CardDescription className="text-sm pt-1 leading-relaxed">
                    {programme.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                      Curriculum Highlights
                    </p>
                    <ul className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
                      {programme.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter className="border-t border-[var(--border)] pt-4">
                  <Button variant="outline" className="w-full justify-between" asChild>
                    <Link href={`/training/programmes/${programme.slug}`}>
                      <span>View Full Syllabus & Application</span>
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
