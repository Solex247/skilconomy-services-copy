import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: "none" | "compact" | "default" | "spacious";
  background?: "default" | "surface" | "brand";
}

const spacingClasses = {
  none: "py-0",
  compact: "py-8 md:py-12",
  default: "py-12 md:py-20",
  spacious: "py-20 md:py-32",
};

const backgroundClasses = {
  default: "bg-[var(--background)]",
  surface: "bg-[var(--surface)]",
  brand: "bg-[var(--brand-primary-muted)]",
};

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing = "default", background = "default", ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "relative w-full",
          spacingClasses[spacing],
          backgroundClasses[background],
          className
        )}
        {...props}
      />
    );
  }
);
Section.displayName = "Section";
