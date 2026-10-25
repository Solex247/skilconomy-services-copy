"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldAlert, LogIn } from "lucide-react";
import { AuthCard } from "./AuthCard";
import { AuthButton } from "./AuthButton";
import { getForbiddenRedirect } from "@/lib/auth/redirects";
import type { UserRole } from "@/lib/auth/types";

export type AccessDeniedVariant = "login-required" | "forbidden";

interface AccessDeniedProps {
  variant?: AccessDeniedVariant;
  userRole?: UserRole | null;
  nextPath?: string;
}

export function AccessDenied({
  variant = "forbidden",
  userRole = null,
  nextPath,
}: AccessDeniedProps) {
  const router = useRouter();

  React.useEffect(() => {
    if (variant === "login-required") {
      const next = nextPath || (typeof window !== "undefined" ? window.location.pathname : "");
      const search = next ? `?reason=login-required&next=${encodeURIComponent(next)}` : "?reason=login-required";
      router.replace(`/login${search}`);
    }
  }, [variant, nextPath, router]);

  if (variant === "login-required") {
    return (
      <AuthCard>
        <div className="text-center py-6">
          <div className="h-12 w-12 rounded-full bg-blue-50 text-[#0066FF] flex items-center justify-center mx-auto mb-4">
            <LogIn className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Login Required</h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            Please log in to continue.
          </p>
          <AuthButton
            onClick={() => {
              const next = nextPath || (typeof window !== "undefined" ? window.location.pathname : "");
              const search = next ? `?reason=login-required&next=${encodeURIComponent(next)}` : "?reason=login-required";
              router.push(`/login${search}`);
            }}
          >
            Go to login
          </AuthButton>
        </div>
      </AuthCard>
    );
  }

  // forbidden variant (403)
  const redirectInfo = getForbiddenRedirect(userRole);

  return (
    <AuthCard>
      <div className="text-center py-4">
        <div className="h-12 w-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Access Denied</h2>
        <p className="text-xs sm:text-sm text-slate-600 mb-6">
          You do not have access to this page.
        </p>
        <Link href={redirectInfo.href} className="w-full block">
          <AuthButton type="button">
            {redirectInfo.label}
          </AuthButton>
        </Link>
      </div>
    </AuthCard>
  );
}
