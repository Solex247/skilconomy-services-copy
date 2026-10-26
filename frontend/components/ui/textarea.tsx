import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-[var(--sk-radius-4)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] px-3 py-2 text-sm text-[var(--color-text-primary)] shadow-none transition-all duration-150 placeholder:text-[var(--color-placeholder)] focus-visible:outline-none focus-visible:border-[var(--color-input-focus)] focus-visible:ring-2 focus-visible:ring-[var(--color-input-focus)]/20 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--color-surface)] read-only:bg-[var(--color-surface)] read-only:cursor-default",
          error && "border-[var(--color-error)] focus-visible:border-[var(--color-error)] focus-visible:ring-[var(--color-error)]/20",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
