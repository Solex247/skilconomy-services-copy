"use client";

import * as React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export type AlertVariant = "error" | "warning" | "success" | "info";

interface AlertBannerProps {
  variant?: AlertVariant;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function AlertBanner({
  variant = "error",
  message,
  onRetry,
  className = "",
}: AlertBannerProps) {
  const styles = {
    error: {
      container: "bg-rose-50/90 border-rose-200/90 text-rose-950",
      icon: <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />,
    },
    warning: {
      container: "bg-amber-50/90 border-amber-200/90 text-amber-950",
      icon: <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />,
    },
    success: {
      container: "bg-emerald-50/90 border-emerald-200/90 text-emerald-950",
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />,
    },
    info: {
      container: "bg-blue-50/90 border-blue-200/90 text-blue-950",
      icon: <Info className="h-4 w-4 text-[#0066FF] shrink-0 mt-0.5" aria-hidden="true" />,
    },
  };

  const current = styles[variant];

  return (
    <div
      role="alert"
      aria-live="polite"
      className={cn(
        "flex items-start justify-between gap-3 p-3.5 sm:p-4 rounded-xl border text-xs sm:text-[13px] font-medium leading-relaxed mb-5 animate-in fade-in slide-in-from-top-1 duration-150",
        current.container,
        className
      )}
    >
      <div className="flex items-start gap-2.5">
        {current.icon}
        <div className="flex-1">{message}</div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1 font-bold text-xs underline hover:no-underline cursor-pointer shrink-0 ml-2"
        >
          <RefreshCw className="h-3 w-3" aria-hidden="true" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}
