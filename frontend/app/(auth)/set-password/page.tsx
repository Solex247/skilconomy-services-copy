"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import { FormField } from "@/components/auth/FormField";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { PasswordRequirements } from "@/components/auth/PasswordRequirements";
import { AuthButton } from "@/components/auth/AuthButton";
import { AlertBanner, type AlertVariant } from "@/components/auth/AlertBanner";
import { DevStateSwitcher } from "@/components/auth/DevStateSwitcher";
import { newPasswordSchema, type NewPasswordFormData } from "@/lib/auth/validation";
import { AUTH_MESSAGES, getMessageForStatus } from "@/lib/auth/messages";
import { setAccountPassword } from "@/lib/auth/service";
import { ApiClientError } from "@/lib/api/errors";

function SetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // In-memory token storage (stripped immediately from URL to satisfy security rules)
  const [tokenCredentials, setTokenCredentials] = React.useState<{
    uid: string;
    token: string;
  }>({ uid: "", token: "" });

  const [linkInvalid, setLinkInvalid] = React.useState(false);
  const [apiError, setApiError] = React.useState<{
    message: string;
    variant: AlertVariant;
    isNetworkOrServer?: boolean;
    isRateLimited?: boolean;
  } | null>(null);

  const [devState, setDevState] = React.useState("default");

  // Security Rule: Read uid & token from address bar, then immediately remove them with history.replaceState
  React.useEffect(() => {
    const rawUid = searchParams.get("uid") || "";
    const rawToken = searchParams.get("token") || "";

    if (rawUid || rawToken) {
      setTokenCredentials({ uid: rawUid, token: rawToken });

      // Strip query parameters from browser address bar immediately without reloading
      if (typeof window !== "undefined") {
        const cleanUrl = window.location.pathname;
        window.history.replaceState(null, document.title, cleanUrl);
      }
    } else {
      // If visited without tokens, flag link problem
      setLinkInvalid(true);
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
    setFocus,
  } = useForm<NewPasswordFormData>({
    resolver: zodResolver(newPasswordSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const watchedPassword = watch("password") || "";

  const onSubmit = async (data: NewPasswordFormData) => {
    setApiError(null);

    // If no credentials in memory, treat as invalid link
    if (!tokenCredentials.uid || !tokenCredentials.token) {
      setLinkInvalid(true);
      return;
    }

    try {
      await setAccountPassword({
        uid: tokenCredentials.uid,
        token: tokenCredentials.token,
        password: data.password,
      });

      // On success, redirect to login with reason=password-set (do not log in automatically)
      router.push("/login?reason=password-set");
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.status === 400 || err.status === 404 || err.code === "TOKEN_EXPIRED" || err.code === "TOKEN_INVALID") {
          // Token expired or already used
          setLinkInvalid(true);
          return;
        }

        if (err.status === 429) {
          setApiError({
            message: AUTH_MESSAGES.errors.rateLimited,
            variant: "warning",
            isRateLimited: true,
          });
          return;
        }

        if (err.status >= 500 || err.status === 0) {
          setApiError({
            message: AUTH_MESSAGES.errors.serverOrNetwork,
            variant: "error",
            isNetworkOrServer: true,
          });
          return;
        }

        // Show server field errors under New password
        if (err.errors) {
          const passwordErr = err.errors.password || err.errors.new_password;
          if (passwordErr) {
            const msg = Array.isArray(passwordErr) ? passwordErr[0] : String(passwordErr);
            setError("password", { type: "server", message: msg });
            setFocus("password");
            return;
          }
        }

        setApiError({
          message: getMessageForStatus(err.status, err.message),
          variant: "error",
        });
      } else {
        setApiError({
          message: AUTH_MESSAGES.errors.serverOrNetwork,
          variant: "error",
          isNetworkOrServer: true,
        });
      }

      setFocus("password");
    }
  };

  // Dev state switcher handling
  React.useEffect(() => {
    if (process.env.NEXT_PUBLIC_UI_STATES !== "1") return;

    if (devState === "link-invalid") {
      setLinkInvalid(true);
      setApiError(null);
    } else if (devState === "500") {
      setLinkInvalid(false);
      setApiError({
        message: AUTH_MESSAGES.errors.serverOrNetwork,
        variant: "error",
        isNetworkOrServer: true,
      });
    } else if (devState === "429") {
      setLinkInvalid(false);
      setApiError({
        message: AUTH_MESSAGES.errors.rateLimited,
        variant: "warning",
        isRateLimited: true,
      });
    } else if (devState === "default") {
      setLinkInvalid(false);
      setApiError(null);
    }
  }, [devState]);

  const devStates = [
    { id: "default", label: "Default" },
    { id: "link-invalid", label: "08 Link Invalid" },
    { id: "429", label: "429 Throttled" },
    { id: "500", label: "500 Network Retry" },
  ];

  return (
    <AuthCard>
      {/* Set Referrer-Policy: no-referrer on set-password page */}
      <head>
        <meta name="referrer" content="no-referrer" />
      </head>

      {linkInvalid ? (
        // Matrix 08: Link Invalid / Expired State (No self-service, staff resend from Admin)
        <div className="py-2 text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="h-14 w-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4 border border-rose-100 shadow-sm">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>

          <h2
            tabIndex={-1}
            className="text-2xl font-extrabold text-slate-900 tracking-tight mb-3 outline-none"
          >
            Link Expired
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 max-w-sm mx-auto">
            {AUTH_MESSAGES.errors.setPasswordLinkExpired}
          </p>

          <Link href="/contact" className="w-full block mb-4">
            <AuthButton type="button">
              Contact us
            </AuthButton>
          </Link>

          <Link
            href="/login"
            className="text-xs sm:text-sm font-semibold text-[#0066FF] hover:underline inline-flex items-center justify-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-[#0066FF] rounded px-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to login</span>
          </Link>
        </div>
      ) : (
        // Matrix 03: Set Password Form
        <>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 tracking-tight mb-2">
              Set your password
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Welcome to Skilconomy. Choose a password to activate your account.
            </p>
          </div>

          {apiError && (
            <AlertBanner
              variant={apiError.variant}
              message={apiError.message}
              onRetry={apiError.isNetworkOrServer ? handleSubmit(onSubmit) : undefined}
            />
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4 sm:space-y-5"
          >
            {/* New Password Field */}
            <FormField
              id="set-password"
              label="New password"
              required
              error={errors.password?.message}
            >
              <PasswordInput
                {...register("password")}
                autoComplete="new-password"
                placeholder="Enter a new password"
                disabled={isSubmitting || apiError?.isRateLimited}
                error={Boolean(errors.password)}
              />
            </FormField>

            {/* Password Requirements Checklist */}
            <PasswordRequirements value={watchedPassword} />

            {/* Confirm Password Field */}
            <FormField
              id="set-confirm-password"
              label="Confirm password"
              required
              error={errors.confirmPassword?.message}
            >
              <PasswordInput
                {...register("confirmPassword")}
                autoComplete="new-password"
                placeholder="Confirm your password"
                disabled={isSubmitting || apiError?.isRateLimited}
                error={Boolean(errors.confirmPassword)}
              />
            </FormField>

            <div className="pt-2">
              <AuthButton
                type="submit"
                isLoading={isSubmitting}
                loadingText="Setting password..."
                disabled={isSubmitting || apiError?.isRateLimited}
              >
                Set password
              </AuthButton>
            </div>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-xs sm:text-sm font-semibold text-[#0066FF] hover:underline inline-flex items-center justify-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-[#0066FF] rounded px-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to login</span>
            </Link>
          </div>
        </>
      )}

      {/* Dev-only state switcher */}
      <DevStateSwitcher
        states={devStates}
        activeState={devState}
        onSelectState={setDevState}
      />
    </AuthCard>
  );
}

export default function SetPasswordPage() {
  return (
    <React.Suspense
      fallback={
        <AuthCard>
          <div className="py-12 flex justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-[#0066FF] border-t-transparent animate-spin" />
          </div>
        </AuthCard>
      }
    >
      <SetPasswordForm />
    </React.Suspense>
  );
}
