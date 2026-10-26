import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center pt-32 pb-20">
      <Container size="sm">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand-primary-muted)] text-[var(--brand-primary)] font-extrabold text-2xl">
            404
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 text-base text-[var(--muted-foreground)] max-w-md">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved, renamed, or is under development.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild>
              <Link href="/">
                <Home className="h-4 w-4" />
                Return to Overview
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/services">
                <Compass className="h-4 w-4" />
                Browse Services
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
