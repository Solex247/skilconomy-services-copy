import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  hint?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-[var(--sk-radius-4)] border border-[var(--color-input-border)] bg-[var(--color-input-bg)] px-3 py-2 text-sm text-[var(--color-text-primary)] shadow-none transition-all duration-150",
          "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[var(--color-text-primary)]",
          "placeholder:text-[var(--color-placeholder)]",
          "focus-visible:outline-none focus-visible:border-[var(--color-input-focus)] focus-visible:ring-2 focus-visible:ring-[var(--color-input-focus)]/20",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-[var(--color-surface)]",
          "read-only:bg-[var(--color-surface)] read-only:cursor-default",
          error && "border-[var(--color-error)] focus-visible:border-[var(--color-error)] focus-visible:ring-[var(--color-error)]/20",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };

