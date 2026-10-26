"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthCard } from "@/components/auth/AuthCard";
import { FormField } from "@/components/auth/FormField";
import { TextInput } from "@/components/auth/TextInput";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { AuthButton } from "@/components/auth/AuthButton";
import { AlertBanner, type AlertVariant } from "@/components/auth/AlertBanner";
import { DevStateSwitcher } from "@/components/auth/DevStateSwitcher";
import { loginSchema, type LoginFormData } from "@/lib/auth/validation";
import { AUTH_MESSAGES, getMessageForStatus } from "@/lib/auth/messages";
import { loginUser } from "@/lib/auth/service";
import { getPostLoginRedirect } from "@/lib/auth/redirects";
import { ApiClientError } from "@/lib/api/errors";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL Query Parameters
  const reasonParam = searchParams.get("reason");
  const nextParam = searchParams.get("next");

  // Local State
  const [apiError, setApiError] = React.useState<{
    message: string;
    variant: AlertVariant;
    isRateLimited?: boolean;
    isNetworkOrServer?: boolean;
    hasAuthError?: boolean;
  } | null>(null);

  const [devState, setDevState] = React.useState("default");

  // React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
    setFocus,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // URL Reason Banner mapping
  const bannerMessage = React.useMemo(() => {
    if (reasonParam && reasonParam in AUTH_MESSAGES.banners) {
      const reasonKey = reasonParam as keyof typeof AUTH_MESSAGES.banners;
      const isSuccess =
        reasonParam === "password-set" || reasonParam === "password-reset";
      return {
        message: AUTH_MESSAGES.banners[reasonKey],
        variant: (isSuccess
          ? "success"
          : reasonParam === "expired"
          ? "warning"
          : "info") as AlertVariant,
      };
    }
    return null;
  }, [reasonParam]);

  // Submit Handler
  const onSubmit = async (data: LoginFormData) => {
    setApiError(null);

    try {
      const response = await loginUser(data);
      const destination = getPostLoginRedirect(response.user?.role, nextParam);
      router.push(destination);
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.status === 401) {
          // 401: Generic message, clear password, keep email, highlight both fields with red border
          setValue("password", "");
          setApiError({
            message: AUTH_MESSAGES.errors.unauthorized,
            variant: "error",
            hasAuthError: true,
          });
          setFocus("password");
          return;
        }

        if (err.status === 429) {
          // 429: Throttled
          setApiError({
            message: AUTH_MESSAGES.errors.rateLimited,
            variant: "warning",
            isRateLimited: true,
          });
          return;
        }

        if (err.status >= 500 || err.status === 0) {
          // 500 or Network: show retry, keep both fields
          setApiError({
            message: AUTH_MESSAGES.errors.serverOrNetwork,
            variant: "error",
            isNetworkOrServer: true,
          });
          return;
        }

        // Map field-level validation errors from server if any
        if (err.errors) {
          Object.entries(err.errors).forEach(([field, msg]) => {
            const messageStr = Array.isArray(msg) ? msg[0] : String(msg);
            if (field === "email" || field === "password") {
              setError(field, { type: "server", message: messageStr });
            }
          });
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

      // Accessibility: Move focus to the first error input
      if (errors.email) {
        setFocus("email");
      } else {
        setFocus("password");
      }
    }
  };

  // Dev state simulation for testing UI specs
  React.useEffect(() => {
    if (process.env.NEXT_PUBLIC_UI_STATES !== "1") return;

    if (devState === "401") {
      setApiError({
        message: AUTH_MESSAGES.errors.unauthorized,
        variant: "error",
        hasAuthError: true,
      });
    } else if (devState === "429") {
      setApiError({
        message: AUTH_MESSAGES.errors.rateLimited,
        variant: "warning",
        isRateLimited: true,
      });
    } else if (devState === "500") {
      setApiError({
        message: AUTH_MESSAGES.errors.serverOrNetwork,
        variant: "error",
        isNetworkOrServer: true,
      });
    } else if (devState === "default") {
      setApiError(null);
    }
  }, [devState]);

  const devStates = [
    { id: "default", label: "Default" },
    { id: "401", label: "401 Auth Error" },
    { id: "429", label: "429 Throttled" },
    { id: "500", label: "500 Network Retry" },
  ];

  return (
    <AuthCard>
      {/* Title & Explanatory Helper Copy */}
      <div className="mb-6">
        <h2 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 tracking-tight mb-2.5">
          Log in
        </h2>
        <div className="space-y-1.5 text-xs text-slate-500 leading-relaxed">
          <p>
            Accounts are created when your application is accepted.{" "}
            <Link
              href="/training/programmes"
              className="font-semibold text-[#0066FF] hover:underline"
            >
              Apply to a programme
            </Link>
          </p>
          <p>
            Looking for our services? No account needed.{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#0066FF] hover:underline"
            >
              Request a service
            </Link>
          </p>
        </div>
      </div>

      {/* Query Reason Banner (e.g., session expired, password set) */}
      {!apiError && bannerMessage && (
        <AlertBanner
          variant={bannerMessage.variant}
          message={bannerMessage.message}
        />
      )}

      {/* Active API Error Banner */}
      {apiError && (
        <AlertBanner
          variant={apiError.variant}
          message={apiError.message}
          onRetry={apiError.isNetworkOrServer ? handleSubmit(onSubmit) : undefined}
        />
      )}

      {/* Login Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4 sm:space-y-5"
      >
        {/* Email Field */}
        <FormField
          id="login-email"
          label="Email"
          required
          error={errors.email?.message}
        >
          <TextInput
            {...register("email")}
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            disabled={isSubmitting || apiError?.isRateLimited}
            error={Boolean(errors.email || apiError?.hasAuthError)}
          />
        </FormField>

        {/* Password Field with Show/Hide Toggle & Forgot Password Link */}
        <FormField
          id="login-password"
          label="Password"
          required
          error={errors.password?.message}
          rightLink={
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-[#0066FF] hover:underline focus:outline-none focus:ring-1 focus:ring-[#0066FF] rounded px-1"
            >
              Forgot password?
            </Link>
          }
        >
          <PasswordInput
            {...register("password")}
            autoComplete="current-password"
            placeholder="Enter your password"
            disabled={isSubmitting || apiError?.isRateLimited}
            error={Boolean(errors.password || apiError?.hasAuthError)}
          />
        </FormField>

        {/* Submit Button */}
        <div className="pt-2">
          <AuthButton
            type="submit"
            isLoading={isSubmitting}
            loadingText="Logging in..."
            disabled={isSubmitting || apiError?.isRateLimited}
          >
            Log in
          </AuthButton>
        </div>
      </form>

      {/* Dev-only state switcher (active only with NEXT_PUBLIC_UI_STATES=1) */}
      <DevStateSwitcher
        states={devStates}
        activeState={devState}
        onSelectState={setDevState}
      />
    </AuthCard>
  );
}

export default function LoginPage() {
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
      <LoginForm />
    </React.Suspense>
  );
}
