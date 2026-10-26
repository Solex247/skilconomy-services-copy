"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheck, ArrowLeft } from "lucide-react";
import { AuthCard } from "@/components/auth/AuthCard";
import { FormField } from "@/components/auth/FormField";
import { TextInput } from "@/components/auth/TextInput";
import { AuthButton } from "@/components/auth/AuthButton";
import { AlertBanner, type AlertVariant } from "@/components/auth/AlertBanner";
import { DevStateSwitcher } from "@/components/auth/DevStateSwitcher";
import { forgotSchema, type ForgotFormData } from "@/lib/auth/validation";
import { AUTH_MESSAGES, getMessageForStatus } from "@/lib/auth/messages";
import { requestPasswordReset } from "@/lib/auth/service";
import { ApiClientError } from "@/lib/api/errors";

export default function ForgotPasswordPage() {
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [apiError, setApiError] = React.useState<{
    message: string;
    variant: AlertVariant;
    isRateLimited?: boolean;
    isNetworkOrServer?: boolean;
  } | null>(null);

  const [devState, setDevState] = React.useState("default");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setFocus,
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotFormData) => {
    setApiError(null);

    try {
      await requestPasswordReset(data);
      // Strictly show success whether or not account exists to prevent email enumeration
      setIsSuccess(true);
    } catch (err) {
      if (err instanceof ApiClientError) {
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

      setFocus("email");
    }
  };

  // Dev state simulation for testing UI specs
  React.useEffect(() => {
    if (process.env.NEXT_PUBLIC_UI_STATES !== "1") return;

    if (devState === "success") {
      setIsSuccess(true);
      setApiError(null);
    } else if (devState === "429") {
      setIsSuccess(false);
      setApiError({
        message: AUTH_MESSAGES.errors.rateLimited,
        variant: "warning",
        isRateLimited: true,
      });
    } else if (devState === "500") {
      setIsSuccess(false);
      setApiError({
        message: AUTH_MESSAGES.errors.serverOrNetwork,
        variant: "error",
        isNetworkOrServer: true,
      });
    } else if (devState === "default") {
      setIsSuccess(false);
      setApiError(null);
    }
  }, [devState]);

  const devStates = [
    { id: "default", label: "Default" },
    { id: "success", label: "Success Sent" },
    { id: "429", label: "429 Throttled" },
    { id: "500", label: "500 Network Retry" },
  ];

  return (
    <AuthCard>
      {isSuccess ? (
        // Matrix 02B: Dispatched Success State
        <div className="py-2 text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
            <MailCheck className="h-7 w-7" aria-hidden="true" />
          </div>

          <h2
            tabIndex={-1}
            className="text-2xl font-extrabold text-slate-900 tracking-tight mb-3 outline-none"
          >
            Check your inbox
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 max-w-sm mx-auto">
            {AUTH_MESSAGES.forgotPassword.success}
          </p>

          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-1.5 w-full h-11 sm:h-12 rounded-full bg-[#0066FF] hover:bg-[#0052CC] text-white font-bold text-sm tracking-wide shadow-md shadow-blue-500/20 transition-all"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to login</span>
          </Link>
        </div>
      ) : (
        // Matrix 02: Default Forgot Form
        <>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 tracking-tight mb-2">
              Forgot your password?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Enter your email and we will send you a reset link.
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
            <FormField
              id="forgot-email"
              label="Email"
              required
              error={errors.email?.message}
            >
              <TextInput
                {...register("email")}
                type="email"
                autoComplete="email"
                placeholder="e.g. name@example.com"
                disabled={isSubmitting || apiError?.isRateLimited}
                error={Boolean(errors.email)}
              />
            </FormField>

            <div className="pt-2">
              <AuthButton
                type="submit"
                isLoading={isSubmitting}
                loadingText="Sending reset link..."
                disabled={isSubmitting || apiError?.isRateLimited}
              >
                Send reset link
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
