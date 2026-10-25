/**
 * Centralized User-Facing Authentication Messages
 *
 * All messages strictly adhere to Phase 1 UX and security requirements.
 * Generic messaging is enforced to avoid account enumeration vulnerabilities.
 */

export const AUTH_MESSAGES = {
  // Validation Messages
  validation: {
    emailRequired: "Enter your email address.",
    emailInvalid: "Enter a valid email address, for example name@example.com.",
    passwordRequired: "Enter your password.",
    newPasswordRequired: "Enter a new password.",
    confirmPasswordRequired: "Confirm your password.",
    passwordMismatch: "The passwords do not match.",
    passwordMinLength: "At least 8 characters",
  },

  // HTTP & API Status Errors
  errors: {
    // 401 Unauthorized — generic to prevent account enumeration
    unauthorized: "Email or password is incorrect.",
    // 429 Too Many Requests
    rateLimited: "Too many attempts. Please wait a few minutes and try again.",
    // 500 / Network Error
    serverOrNetwork: "Something went wrong on our side. Please try again.",
    // 403 Forbidden
    forbidden: "You do not have access to this page.",
    // Set Password link problem
    setPasswordLinkExpired:
      "This link has expired or was already used. Contact us and we will send a new one.",
    // Reset Password link problem
    resetPasswordLinkExpired:
      "This link has expired or was already used.",
  },

  // Query Parameter Reason Banners on /login
  banners: {
    expired: "Your session has expired. Please log in again.",
    "login-required": "Please log in to continue.",
    "password-set": "Your password is set. Log in to continue.",
    "password-reset": "Your password has been reset. Log in with your new password.",
  },

  // Forgot Password Confirmation
  forgotPassword: {
    success:
      "If an account exists for this email, we have sent a link. The link works once and expires in 72 hours.",
  },
} as const;

/**
 * Resolves API status code to user-friendly message
 */
export function getMessageForStatus(
  status: number,
  fallbackMessage?: string
): string {
  if (status === 401) {
    return AUTH_MESSAGES.errors.unauthorized;
  }
  if (status === 429) {
    return AUTH_MESSAGES.errors.rateLimited;
  }
  if (status === 403) {
    return AUTH_MESSAGES.errors.forbidden;
  }
  if (status === 0 || status >= 500) {
    return AUTH_MESSAGES.errors.serverOrNetwork;
  }
  return fallbackMessage || AUTH_MESSAGES.errors.serverOrNetwork;
}
