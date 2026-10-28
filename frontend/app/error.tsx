"use client";

import { useEffect } from "react";
import { ErrorSuiteContent } from "@/components/sections/error/ErrorSuiteContent";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console or error reporting service
    console.error("Runtime exception captured:", error);
  }, [error]);

  return <ErrorSuiteContent initialScenario="500" onResetError={reset} showToolbar={true} />;
}
