import Link from "next/link";
import { ArrowRight, Cloud, Code2, Cpu, LineChart } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const sampleServices = [
  {
    slug: "software-engineering",
    title: "Software Engineering & Architecture",
    category: "Product Engineering",
    description: "End-to-end web, mobile, and distributed backend development engineered for resilience, high throughput, and seamless maintainability.",
    icon: Code2,
    capabilities: ["Full-Stack Web Systems", "Microservices & APIs", "Mobile Applications", "Automated Testing & CI/CD"],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Infrastructure & DevOps",
    category: "Cloud Operations",
    description: "Modern cloud platform architecture, container orchestration, automated infrastructure-as-code, and 24/7 observability.",
    icon: Cloud,
    capabilities: ["Kubernetes & Docker", "Multi-Cloud Strategy", "Terraform & IaC", "Monitoring & Incident Response"],
  },
  {
    slug: "ai-automation",
    title: "AI Integration & Process Automation",
    category: "Applied AI",
    description: "Pragmatic enterprise AI solutions, custom agent workflows, document intelligence, and automated business operations.",
    icon: Cpu,
    capabilities: ["Intelligent Agent Workflows", "LLM Fine-Tuning & RAG", "Data Pipeline Automation", "Internal Productivity Tools"],
  },
  {
    slug: "digital-consulting",
    title: "Technology Advisory & Delivery",
    category: "Advisory",
    description: "Strategic guidance for digital transformation, technical due diligence, team augmentation, and delivery governance.",
    icon: LineChart,
    capabilities: ["Architecture Reviews", "Delivery Governance", "Platform Audits", "CTO Advisory"],
  },
];

export const metadata = {
  title: "Services Hub — Enterprise Capabilities",
  description: "Enterprise software engineering, cloud architecture, and digital transformation capabilities from Skilconomy.",
};

export default function ServicesPage() {
  return (
    <div className="flex-1 flex flex-col">
      <PageHeader
        badge={<Badge variant="accent">Services Experience</Badge>}
        title="Engineering & Digital Services"
        description="High-velocity technology execution for growing enterprises and technology-first organizations."
      >
        <Button asChild>
          <Link href="/services/software-engineering">
            View Featured Capability
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </Button>
      </PageHeader>

      <Section spacing="default">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sampleServices.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.slug} className="flex flex-col justify-between hover:border-[var(--brand-primary)]/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-primary-muted)] text-[var(--brand-primary)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="outline">{service.category}</Badge>
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-sm pt-1 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                        Core Capabilities
                      </p>
                      <ul className="grid grid-cols-2 gap-2 text-xs text-[var(--muted-foreground)]">
                        {service.capabilities.map((cap) => (
                          <li key={cap} className="flex items-center gap-1.5">
                            <span className="h-1 w-1 rounded-full bg-[var(--brand-primary)]" />
                            {cap}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>

                  <CardFooter className="border-t border-[var(--border)] pt-4">
                    <Button variant="outline" className="w-full justify-between" asChild>
                      <Link href={`/services/${service.slug}`}>
                        <span>Learn More & Scope Project</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>
    </div>
  );
}
