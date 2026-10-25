/**
 * Authentication Domain Types for Skilconomy Platform
 *
 * Roles strictly adhere to Phase 1 specifications:
 * - admin
 * - finance
 * - training_manager
 * - staff
 * - student
 */

export type UserRole =
  | "admin"
  | "finance"
  | "training_manager"
  | "staff"
  | "student";

export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
  isEmailVerified?: boolean;
  createdAt?: string;
}

export interface LoginResponse {
  user: AuthUser;
  token?: string;
  accessToken?: string;
  refreshToken?: string;
  message?: string;
}

export type AuthReasonBanner =
  | "expired"
  | "login-required"
  | "password-set"
  | "password-reset";

export interface ApiFieldErrorMap {
  [fieldName: string]: string | string[];
}
