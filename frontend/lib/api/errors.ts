import type { ApiErrorResponse } from "@/types/api";

/**
 * Standard Application API Error class
 */
export class ApiClientError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly errors?: Record<string, string[] | string>;
  readonly raw?: unknown;

  constructor(
    message: string,
    status: number = 500,
    options?: {
      code?: string;
      errors?: Record<string, string[] | string>;
      raw?: unknown;
    }
  ) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = options?.code;
    this.errors = options?.errors;
    this.raw = options?.raw;

    // Maintain proper prototype chain
    Object.setPrototypeOf(this, ApiClientError.prototype);
  }

  get isNetworkError(): boolean {
    return this.status === 0;
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }

  get isForbidden(): boolean {
    return this.status === 403;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }

  get isValidationError(): boolean {
    return this.status === 400 || this.status === 422;
  }

  get isServerError(): boolean {
    return this.status >= 500;
  }

  /**
   * Factory method to normalize varied error responses from the backend
   */
  static fromResponse(status: number, data: unknown, fallbackMessage?: string): ApiClientError {
    const errorPayload = (typeof data === "object" && data !== null ? data : {}) as ApiErrorResponse;

    const message =
      errorPayload.message ||
      errorPayload.detail ||
      fallbackMessage ||
      `Request failed with status code ${status}`;

    return new ApiClientError(message, status, {
      code: errorPayload.code,
      errors: errorPayload.errors,
      raw: data,
    });
  }

  /**
   * Factory method for network or timeout failures
   */
  static networkError(originalError: Error): ApiClientError {
    return new ApiClientError(
      originalError.message || "Network connection failure. Please check your internet connection.",
      0,
      { code: "NETWORK_ERROR", raw: originalError }
    );
  }
}
