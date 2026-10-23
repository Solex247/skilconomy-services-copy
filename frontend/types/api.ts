/**
 * TypeScript API contracts, response models, and error schemas.
 */

export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
  code?: string;
}

export interface ApiErrorResponse {
  message?: string;
  detail?: string;
  code?: string;
  errors?: Record<string, string[] | string>;
  status?: number;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface RequestOptions extends Omit<RequestInit, "body" | "method"> {
  params?: Record<string, string | number | boolean | null | undefined>;
  authToken?: string;
  json?: unknown;
}
