import { cn } from "@/lib/utils/cn";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-[var(--sk-radius-4)] bg-[var(--color-surface-hover)]", className)}
      {...props}
    />
  );
}

export { Skeleton };
