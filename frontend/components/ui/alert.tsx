import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const alertVariants = cva(
  "relative w-full rounded-[var(--sk-radius-4)] border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-[var(--color-text-primary)] [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-bg-card)] text-[var(--color-text-primary)] border-[var(--color-border)]",
        destructive:
          "border-[var(--color-error)]/40 text-[var(--color-error)] [&>svg]:text-[var(--color-error)] bg-[var(--color-error-bg)]",
        success:
          "border-[var(--color-success)]/40 text-[var(--color-success)] [&>svg]:text-[var(--color-success)] bg-[var(--color-success-bg)]",
        warning:
          "border-[var(--color-warning)]/40 text-[var(--color-warning)] [&>svg]:text-[var(--color-warning)] bg-[var(--color-warning-bg)]",
        info:
          "border-[var(--color-info)]/40 text-[var(--color-info)] [&>svg]:text-[var(--color-info)] bg-[var(--color-info-bg)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1 font-semibold leading-none tracking-tight text-[var(--color-text-primary)]", className)}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed text-[var(--color-text-secondary)]", className)}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };
