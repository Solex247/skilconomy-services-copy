import * as React from "react";
import { Container } from "./Container";
import { cn } from "@/lib/utils/cn";

export interface PageHeaderProps {
  badge?: React.ReactNode;
  title: string;
  description?: string;
  children?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function PageHeader({
  badge,
  title,
  description,
  children,
  align = "left",
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "border-b border-[var(--border)] bg-[var(--surface)] pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-36 md:pb-16",
        className
      )}
    >
      <Container>
        <div
          className={cn(
            "flex flex-col gap-4",
            align === "center" ? "items-center text-center max-w-3xl mx-auto" : "max-w-4xl"
          )}
        >
          {badge && <div className="inline-flex">{badge}</div>}
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-2 flex flex-wrap gap-3">{children}</div>}
        </div>
      </Container>
    </div>
  );
}
