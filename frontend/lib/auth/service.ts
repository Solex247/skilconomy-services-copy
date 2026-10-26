import { apiClient } from "@/lib/api/client";
import { ApiClientError } from "@/lib/api/errors";
import { setStoredToken, getStoredToken } from "./index";
import type { LoginFormData, ForgotFormData } from "./validation";
import type { LoginResponse } from "./types";

/**
 * Executes login against the authentication API.
 * Never logs credentials, tokens or full payload.
 */
export async function loginUser(credentials: LoginFormData): Promise<LoginResponse> {
  try {
    const response = await apiClient.post<LoginResponse>("/auth/login/", credentials);
    const token = response.token || response.accessToken;
    if (token) {
      setStoredToken(token);
    }
    return response;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    throw ApiClientError.networkError(error instanceof Error ? error : new Error(String(error)));
  }
}

/**
 * Requests a password reset link.
 * Generic response is expected whether or not the account exists.
 */
export async function requestPasswordReset(payload: ForgotFormData): Promise<{ success: boolean }> {
  try {
    await apiClient.post("/auth/forgot-password/", payload);
    return { success: true };
  } catch (error) {
    if (error instanceof ApiClientError) {
      // 404 from backend is treated as successful dispatch for non-disclosure
      if (error.status === 404) {
        return { success: true };
      }
      throw error;
    }
    throw ApiClientError.networkError(error instanceof Error ? error : new Error(String(error)));
  }
}

/**
 * Activates account by setting password via secure invitation token.
 */
export async function setAccountPassword(payload: {
  uid: string;
  token: string;
  password: string;
}): Promise<{ success: boolean }> {
  try {
    await apiClient.post("/auth/set-password/", payload);
    return { success: true };
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    throw ApiClientError.networkError(error instanceof Error ? error : new Error(String(error)));
  }
}

/**
 * Resets account password via recovery token.
 */
export async function resetAccountPassword(payload: {
  uid: string;
  token: string;
  password: string;
}): Promise<{ success: boolean }> {
  try {
    await apiClient.post("/auth/reset-password/", payload);
    return { success: true };
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    throw ApiClientError.networkError(error instanceof Error ? error : new Error(String(error)));
  }
}

/**
 * Logs out the active user:
 * Invokes POST /auth/logout/, clears stored state, and redirects to home.
 */
export async function logoutUser(): Promise<void> {
  const token = getStoredToken();
  try {
    if (token) {
      await apiClient.post("/auth/logout/", undefined, { authToken: token });
    }
  } catch {
    // Graceful teardown even if network fails
  } finally {
    setStoredToken(null);
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  }
}
