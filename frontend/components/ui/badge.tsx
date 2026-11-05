import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-[var(--sk-radius-full)] border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] focus:ring-offset-2",
  {
    variants: {
      variant: {
        /* Indigo primary */
        default:
          "border-transparent bg-[var(--color-brand-primary)] text-white shadow-sm hover:bg-[var(--color-brand-primary-hover)]",
        /* Teal secondary */
        secondary:
          "border-transparent bg-[var(--color-brand-secondary)] text-white hover:bg-[var(--color-brand-secondary-hover)]",
        /* Indigo subtle (pill on light bg) */
        primary:
          "border-[var(--sk-p-20)] bg-[var(--sk-p-10)] text-[var(--color-brand-primary)]",
        /* Teal subtle */
        teal:
          "border-[var(--sk-s-20)] bg-[var(--sk-s-10)] text-[var(--color-brand-secondary)]",
        /* Semantic states */
        success:
          "border-transparent bg-[var(--color-success-bg)] text-[var(--color-success)] border-[var(--sk-g-20)]",
        warning:
          "border-transparent bg-[var(--color-warning-bg)] text-[var(--color-warning)] border-[var(--sk-w-20)]",
        destructive:
          "border-transparent bg-[var(--color-error-bg)] text-[var(--color-error)] border-[var(--sk-r-20)]",
        info:
          "border-transparent bg-[var(--color-info-bg)] text-[var(--color-info)] border-[var(--sk-p-20)]",
        /* Neutral outline */
        outline:
          "border-[var(--color-border)] text-[var(--color-text-secondary)] bg-transparent",
        /* Muted surface */
        muted:
          "border-transparent bg-[var(--color-surface)] text-[var(--color-text-tertiary)]",
        /* Accent alias (backward-compat) */
        accent:
          "border-transparent bg-[var(--color-brand-primary-muted)] text-[var(--color-brand-primary)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

