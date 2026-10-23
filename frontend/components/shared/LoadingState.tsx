import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface LoadingStateProps {
  message?: string;
  description?: string;
  className?: string;
  fullHeight?: boolean;
}

export function LoadingState({
  message = "Loading data...",
  description,
  className,
  fullHeight = false,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-center justify-center p-8 text-center",
        fullHeight ? "min-h-[50vh]" : "py-12",
        className
      )}
    >
      <Loader2 className="h-8 w-8 animate-spin text-[var(--brand-primary)]" />
      <p className="mt-3 text-sm font-medium text-[var(--foreground)]">{message}</p>
      {description && (
        <p className="mt-1 text-xs text-[var(--muted-foreground)] max-w-sm">
          {description}
        </p>
      )}
      <span className="sr-only">Loading content, please wait.</span>
    </div>
  );
}
