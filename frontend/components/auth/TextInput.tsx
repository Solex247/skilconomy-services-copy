"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface TextInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl text-sm sm:text-base text-slate-900 bg-white border transition-all duration-150",
          "placeholder:text-slate-400 placeholder:text-sm",
          "focus:outline-none focus:ring-2 focus:ring-offset-0",
          "disabled:opacity-60 disabled:bg-slate-50 disabled:cursor-not-allowed",
          error
            ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20 text-rose-950"
            : "border-slate-200 hover:border-slate-300 focus:border-[#0066FF] focus:ring-[#0066FF]/20",
          className
        )}
        {...props}
      />
    );
  }
);

TextInput.displayName = "TextInput";
