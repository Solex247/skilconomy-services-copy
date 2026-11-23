export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ResponseMeta {
  requestId: string;
  timestamp: string;
  pagination?: PaginationMeta;
}

export interface SuccessResponse<T> {
  success: true;
  data: T;
  meta: ResponseMeta;
}

export interface ErrorBody {
  /** Stable, machine-readable code the frontend can switch on. */
  code: string;
  /** Human-readable, safe to show to users. Never contains internals. */
  message: string;
  /** Optional structured detail, e.g. per-field validation issues. */
  details?: unknown;
}

export interface ErrorMeta {
  requestId: string;
  timestamp: string;
  path: string;
}

export interface ErrorResponse {
  success: false;
  error: ErrorBody;
  meta: ErrorMeta;
}
