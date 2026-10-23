import { ApiClientError } from "./errors";
import type { HttpMethod, RequestOptions } from "@/types/api";

/**
 * Resolves the API Base URL from environment variables.
 * Supports both NEXT_PUBLIC_API_BASE_URL and NEXT_PUBLIC_API_URL (used in CI).
 */
export function getApiBaseUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:8000/api/v1";

  // Strip trailing slash if present
  return url.replace(/\/+$/, "");
}

/**
 * Builds URL with query parameters safely.
 */
function buildUrl(
  path: string,
  params?: Record<string, string | number | boolean | null | undefined>
): string {
  const baseUrl = getApiBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = new URL(`${baseUrl}${normalizedPath}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        fullUrl.searchParams.append(key, String(value));
      }
    });
  }

  return fullUrl.toString();
}

/**
 * Core HTTP Request dispatcher
 */
async function request<T = unknown>(
  path: string,
  method: HttpMethod,
  options: RequestOptions = {}
): Promise<T> {
  const { params, authToken, json, headers = {}, signal, ...customInit } = options;
  const url = buildUrl(path, params);

  const requestHeaders = new Headers(headers);

  // Default content headers
  if (!requestHeaders.has("Accept")) {
    requestHeaders.set("Accept", "application/json");
  }

  if (json !== undefined && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  // Inject Bearer token if provided
  if (authToken) {
    requestHeaders.set("Authorization", `Bearer ${authToken}`);
  }

  const fetchInit: RequestInit = {
    ...customInit,
    method,
    headers: requestHeaders,
    signal,
    body: json !== undefined ? JSON.stringify(json) : undefined,
  };

  let response: Response;
  try {
    response = await fetch(url, fetchInit);
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiClientError("Request was cancelled", 0, { code: "ABORT_ERROR" });
    }
    throw ApiClientError.networkError(err instanceof Error ? err : new Error(String(err)));
  }

  // Parse response body
  let responseData: unknown = null;
  const contentType = response.headers.get("content-type");

  if (contentType && contentType.includes("application/json")) {
    try {
      responseData = await response.json();
    } catch {
      responseData = null;
    }
  } else {
    try {
      responseData = await response.text();
    } catch {
      responseData = null;
    }
  }

  // Handle non-2xx responses
  if (!response.ok) {
    throw ApiClientError.fromResponse(response.status, responseData);
  }

  return responseData as T;
}

/**
 * Exported API Client Object
 */
export const apiClient = {
  get<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
    return request<T>(path, "GET", options);
  },

  post<T = unknown>(path: string, body?: unknown, options?: Omit<RequestOptions, "json">): Promise<T> {
    return request<T>(path, "POST", { ...options, json: body });
  },

  put<T = unknown>(path: string, body?: unknown, options?: Omit<RequestOptions, "json">): Promise<T> {
    return request<T>(path, "PUT", { ...options, json: body });
  },

  patch<T = unknown>(path: string, body?: unknown, options?: Omit<RequestOptions, "json">): Promise<T> {
    return request<T>(path, "PATCH", { ...options, json: body });
  },

  delete<T = unknown>(path: string, options?: RequestOptions): Promise<T> {
    return request<T>(path, "DELETE", options);
  },
};
