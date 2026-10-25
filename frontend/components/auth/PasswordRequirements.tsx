"use client";

import * as React from "react";
import { Check, Circle } from "lucide-react";

interface PasswordRequirementsProps {
  value: string;
  className?: string;
}

export function PasswordRequirements({
  value,
  className = "",
}: PasswordRequirementsProps) {
  const hasMinLength = value.length >= 8;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center gap-2 text-xs">
        {hasMinLength ? (
          <span className="flex items-center justify-center h-4 w-4 rounded-full bg-emerald-100 text-emerald-600">
            <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
          </span>
        ) : (
          <span className="flex items-center justify-center h-4 w-4 text-slate-300">
            <Circle className="h-2 w-2 fill-current" aria-hidden="true" />
          </span>
        )}
        <span
          className={
            hasMinLength
              ? "text-emerald-700 font-medium"
              : "text-slate-500 font-normal"
          }
        >
          At least 8 characters
        </span>
      </div>
    </div>
  );
}
