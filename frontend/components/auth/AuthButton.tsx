"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface AuthButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  variant?: "primary" | "secondary" | "outline";
}

export const AuthButton = React.forwardRef<HTMLButtonElement, AuthButtonProps>(
  (
    {
      children,
      isLoading = false,
      loadingText,
      disabled,
      className,
      variant = "primary",
      type = "submit",
      ...props
    },
    ref
  ) => {
    const isPending = isLoading || disabled;

    const variantStyles = {
      primary:
        "bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-md shadow-blue-500/20 active:scale-[0.99]",
      secondary:
        "bg-slate-100 hover:bg-slate-200 text-slate-800 active:scale-[0.99]",
      outline:
        "border border-slate-200 hover:bg-slate-50 text-slate-700 active:scale-[0.99]",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={isPending}
        className={cn(
          "w-full h-11 sm:h-12 px-6 rounded-full font-bold text-sm sm:text-[15px] tracking-wide transition-all duration-150",
          "flex items-center justify-center gap-2 cursor-pointer select-none",
          "focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:ring-offset-2",
          "disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-current" aria-hidden="true" />
            <span>{loadingText || "Please wait..."}</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

AuthButton.displayName = "AuthButton";
