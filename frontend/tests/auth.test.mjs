import test from "node:test";
import assert from "node:assert/strict";

// We can test validation logic and redirects
import { z } from "zod";

const AUTH_MESSAGES = {
  validation: {
    emailRequired: "Enter your email address.",
    emailInvalid: "Enter a valid email address, for example name@example.com.",
    passwordRequired: "Enter your password.",
    confirmPasswordRequired: "Confirm your password.",
    passwordMismatch: "The passwords do not match.",
    passwordMinLength: "At least 8 characters",
  },
  errors: {
    unauthorized: "Email or password is incorrect.",
    rateLimited: "Too many attempts. Please wait a few minutes and try again.",
    serverOrNetwork: "Something went wrong on our side. Please try again.",
    forbidden: "You do not have access to this page.",
    setPasswordLinkExpired:
      "This link has expired or was already used. Contact us and we will send a new one.",
    resetPasswordLinkExpired: "This link has expired or was already used.",
  },
  banners: {
    expired: "Your session has expired. Please log in again.",
    "login-required": "Please log in to continue.",
    "password-set": "Your password is set. Log in to continue.",
    "password-reset": "Your password has been reset. Log in with your new password.",
  },
};

function getMessageForStatus(status, fallbackMessage) {
  if (status === 401) return AUTH_MESSAGES.errors.unauthorized;
  if (status === 429) return AUTH_MESSAGES.errors.rateLimited;
  if (status === 403) return AUTH_MESSAGES.errors.forbidden;
  if (status === 0 || status >= 500) return AUTH_MESSAGES.errors.serverOrNetwork;
  return fallbackMessage || AUTH_MESSAGES.errors.serverOrNetwork;
}

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: AUTH_MESSAGES.validation.emailRequired })
    .email({ message: AUTH_MESSAGES.validation.emailInvalid }),
  password: z
    .string()
    .min(1, { message: AUTH_MESSAGES.validation.passwordRequired }),
});

const forgotSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: AUTH_MESSAGES.validation.emailRequired })
    .email({ message: AUTH_MESSAGES.validation.emailInvalid }),
});

const newPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, { message: AUTH_MESSAGES.validation.passwordMinLength }),
    confirmPassword: z
      .string()
      .min(1, { message: AUTH_MESSAGES.validation.confirmPasswordRequired }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: AUTH_MESSAGES.validation.passwordMismatch,
    path: ["confirmPassword"],
  });

function validateNextUrl(next) {
  if (!next) return null;
  const trimmed = next.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.startsWith("/\\")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    const hostname = parsed.hostname.toLowerCase();
    if (hostname === "skilconomy.com" || hostname.endsWith(".skilconomy.com")) {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}

function getPostLoginRedirect(role, nextParam) {
  const safeNext = validateNextUrl(nextParam);
  if (safeNext) return safeNext;
  if (role === "student") {
    return "https://training.skilconomy.com/dashboard";
  }
  return "https://admin.skilconomy.com/";
}

test("loginSchema validation", () => {
  // Empty inputs
  const emptyRes = loginSchema.safeParse({ email: "", password: "" });
  assert.equal(emptyRes.success, false);
  assert.equal(emptyRes.error.issues[0].message, AUTH_MESSAGES.validation.emailRequired);

  // Invalid email
  const badEmailRes = loginSchema.safeParse({ email: "invalid-email", password: "secret" });
  assert.equal(badEmailRes.success, false);
  assert.equal(badEmailRes.error.issues[0].message, AUTH_MESSAGES.validation.emailInvalid);

  // Valid credentials
  const validRes = loginSchema.safeParse({ email: "student@example.com", password: "Password123!" });
  assert.equal(validRes.success, true);
});

test("forgotSchema validation", () => {
  const emptyRes = forgotSchema.safeParse({ email: "" });
  assert.equal(emptyRes.success, false);

  const validRes = forgotSchema.safeParse({ email: "user@example.com" });
  assert.equal(validRes.success, true);
});

test("newPasswordSchema validation & password match", () => {
  // Short password (< 8 chars)
  const shortRes = newPasswordSchema.safeParse({ password: "short", confirmPassword: "short" });
  assert.equal(shortRes.success, false);
  assert.equal(shortRes.error.issues[0].message, AUTH_MESSAGES.validation.passwordMinLength);

  // Mismatch
  const mismatchRes = newPasswordSchema.safeParse({ password: "ValidPassword123", confirmPassword: "DifferentPassword123" });
  assert.equal(mismatchRes.success, false);
  assert.equal(mismatchRes.error.issues[0].message, AUTH_MESSAGES.validation.passwordMismatch);

  // Match and valid
  const matchRes = newPasswordSchema.safeParse({ password: "ValidPassword123", confirmPassword: "ValidPassword123" });
  assert.equal(matchRes.success, true);
});

test("error-to-message mapping", () => {
  assert.equal(getMessageForStatus(401), "Email or password is incorrect.");
  assert.equal(getMessageForStatus(429), "Too many attempts. Please wait a few minutes and try again.");
  assert.equal(getMessageForStatus(500), "Something went wrong on our side. Please try again.");
  assert.equal(getMessageForStatus(0), "Something went wrong on our side. Please try again.");
  assert.equal(getMessageForStatus(403), "You do not have access to this page.");
});

test("open redirect prevention via validateNextUrl", () => {
  // Safe relative paths
  assert.equal(validateNextUrl("/dashboard"), "/dashboard");
  assert.equal(validateNextUrl("/training/programmes"), "/training/programmes");

  // Malicious open redirect attacks
  assert.equal(validateNextUrl("//evil.com"), null);
  assert.equal(validateNextUrl("/\\evil.com"), null);
  assert.equal(validateNextUrl("https://evil.com/phishing"), null);
  assert.equal(validateNextUrl("javascript:alert(1)"), null);

  // Safe skilconomy.com domain
  assert.equal(validateNextUrl("https://training.skilconomy.com/dashboard"), "https://training.skilconomy.com/dashboard");
  assert.equal(validateNextUrl("https://admin.skilconomy.com/"), "https://admin.skilconomy.com/");
});

test("role-based post-login redirects", () => {
  assert.equal(getPostLoginRedirect("student"), "https://training.skilconomy.com/dashboard");
  assert.equal(getPostLoginRedirect("admin"), "https://admin.skilconomy.com/");
  assert.equal(getPostLoginRedirect("finance"), "https://admin.skilconomy.com/");
  assert.equal(getPostLoginRedirect("training_manager"), "https://admin.skilconomy.com/");
  assert.equal(getPostLoginRedirect("staff"), "https://admin.skilconomy.com/");

  // When next is present and safe
  assert.equal(getPostLoginRedirect("student", "/training/cohort-2027"), "/training/cohort-2027");
});
