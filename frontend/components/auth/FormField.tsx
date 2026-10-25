"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: string;
  rightLink?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required = true,
  optional = false,
  error,
  hint,
  rightLink,
  children,
  className = "",
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="block text-xs sm:text-[13px] font-bold text-slate-800 tracking-wide select-none"
        >
          {label}{" "}
          {required && (
            <span className="font-normal text-slate-500">(required)</span>
          )}
          {optional && (
            <span className="font-normal text-slate-400">(optional)</span>
          )}
        </label>
        {rightLink && <div>{rightLink}</div>}
      </div>

      <div className="relative">
        {React.isValidElement(children)
          ? React.cloneElement(children as React.ReactElement<{
              id?: string;
              "aria-invalid"?: boolean;
              "aria-describedby"?: string;
            }>, {
              id,
              "aria-invalid": Boolean(error),
              "aria-describedby": error
                ? errorId
                : hint
                ? hintId
                : undefined,
            })
          : children}
      </div>

      {error ? (
        <div
          id={errorId}
          role="alert"
          aria-live="polite"
          className="flex items-center gap-1.5 text-xs text-rose-600 font-medium mt-1 animate-in fade-in slide-in-from-top-1 duration-150"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <p id={hintId} className="text-xs text-slate-500 mt-1">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
