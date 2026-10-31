"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  error?: boolean;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, error, id, disabled, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);

    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev);
    };

    return (
      <div className="relative w-full">
        <input
          ref={ref}
          id={id}
          type={showPassword ? "text" : "password"}
          disabled={disabled}
          className={cn(
            "w-full h-11 sm:h-12 pl-3.5 sm:pl-4 pr-12 rounded-xl text-sm sm:text-base text-slate-900 bg-white border transition-all duration-150",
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
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full-lg text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0066FF] disabled:opacity-40 disabled:pointer-events-none select-none cursor-pointer"
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";
