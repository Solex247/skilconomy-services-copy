import { z } from "zod";
import { AUTH_MESSAGES } from "./messages";

/**
 * Login Form Schema
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: AUTH_MESSAGES.validation.emailRequired })
    .email({ message: AUTH_MESSAGES.validation.emailInvalid }),
  password: z
    .string()
    .min(1, { message: AUTH_MESSAGES.validation.passwordRequired }),
});

export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Forgot Password Schema
 */
export const forgotSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: AUTH_MESSAGES.validation.emailRequired })
    .email({ message: AUTH_MESSAGES.validation.emailInvalid }),
});

export type ForgotFormData = z.infer<typeof forgotSchema>;

/**
 * Set & Reset Password Schema
 * Password confirmation validation with exact error copy.
 */
export const newPasswordSchema = z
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

export type NewPasswordFormData = z.infer<typeof newPasswordSchema>;
