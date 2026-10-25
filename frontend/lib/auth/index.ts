/**
 * Authentication Module Index
 *
 * Central export hub for all authentication utilities, services, validation schemas,
 * and user-facing message constants.
 */

import type { AuthSession, UserProfile } from "@/types";

const TOKEN_STORAGE_KEY = "skilconomy_access_token";

/**
 * Safe accessor for client-side stored session token
 */
export function getStoredToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Safe persistence for client-side session token
 */
export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Fail silently in restricted storage environments (e.g. private browsing)
  }
}

/**
 * Initial empty session state
 */
export const initialSession: AuthSession = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
};

/**
 * Helper to determine if a user profile has completed email verification
 */
export function isAccountActivated(user: UserProfile | null): boolean {
  if (!user) return false;
  return user.isEmailVerified;
}

// Re-export Phase 1 auth primitives
export * from "./types";
export * from "./messages";
export * from "./validation";
export * from "./redirects";
export * from "./service";
