import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-[var(--foreground)] [&>svg~*]:pl-7",
  {
    variants: {
      variant: {
        default: "bg-[var(--card)] text-[var(--foreground)] border-[var(--border)]",
        destructive:
          "border-[var(--destructive)]/50 text-[var(--destructive)] dark:border-[var(--destructive)] [&>svg]:text-[var(--destructive)] bg-red-500/10",
        success:
          "border-emerald-500/50 text-emerald-800 dark:text-emerald-300 [&>svg]:text-emerald-600 bg-emerald-500/10",
        warning:
          "border-amber-500/50 text-amber-800 dark:text-amber-300 [&>svg]:text-amber-600 bg-amber-500/10",
        info:
          "border-[var(--brand-primary)]/50 text-[var(--brand-primary)] [&>svg]:text-[var(--brand-primary)] bg-[var(--brand-primary-muted)]",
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
    className={cn("mb-1 font-medium leading-none tracking-tight", className)}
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
    className={cn("text-sm [&_p]:leading-relaxed opacity-90", className)}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };
