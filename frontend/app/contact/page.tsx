import { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Request a Consultation — Skilconomy Ltd",
  description: "Schedule a discussion with Skilconomy engineering leaders and solution consultants.",
};

export default function ContactPage() {
  return (
    <div className="flex-1 pb-16">
      <PageHeader
        badge={
          <Badge variant="outline" className="gap-1.5">
            <Mail className="h-3.5 w-3.5" />
            Advisory &amp; Engagement
          </Badge>
        }
        title="Request a Consultation"
        description="Connect with our technical architects and programme directors to discuss custom software development, cloud infrastructure, or corporate cohort training."
      />

      <Container className="mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Office Desks */}
          <div className="lg:col-span-5 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Corporate Headquarters</CardTitle>
                <CardDescription>
                  Our primary hubs serve international enterprise clients and training cohorts.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#0066FF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 dark:text-slate-100">London &amp; Lagos Desks</strong>
                    <span>Innovation Campus, Level 4 Tech Quarter, London &amp; Lagos Desks</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#0066FF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 dark:text-slate-100">Direct Telephone</strong>
                    <span>+44 (0) 20 8144 9200 / +234 810 000 7545</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#0066FF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 dark:text-slate-100">Electronic Mail</strong>
                    <span>contact@skilconomy.com / partnerships@skilconomy.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#0066FF] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 dark:text-slate-100">Response Horizon</strong>
                    <span>Standard enterprise response within 1 business day.</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Consultation Request Form */}
          <div className="lg:col-span-7">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Start a Consultation Request</CardTitle>
                <CardDescription>
                  Provide a brief summary of your organization&apos;s goals and requirements.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Full Name *
                      </label>
                      <Input placeholder="e.g. Alexander Vance" required />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Work Email *
                      </label>
                      <Input type="email" placeholder="alexander@company.com" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Company or Organization
                      </label>
                      <Input placeholder="Enterprise Ltd" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Service Focus
                      </label>
                      <Input placeholder="Software Engineering / Training Academy / Labs" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Project or Training Scope Overview *
                    </label>
                    <Textarea
                      rows={4}
                      placeholder="Outline key objectives, timeline constraints, team sizes, or specific engineering requirements..."
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full sm:w-auto rounded-full bg-[#0066FF] hover:bg-[#0052cc] text-white px-8 py-2.5"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Consultation Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
