import { HttpException, HttpStatus } from '@nestjs/common';

export interface ValidationIssue {
  field: string;
  messages: string[];
}

/**
 * Domain-level error with a stable machine-readable code.
 * Example: throw new AppException(HttpStatus.CONFLICT, 'ENROLLMENT_DUPLICATE', 'Student is already enrolled');
 */
export class AppException extends HttpException {
  constructor(
    status: HttpStatus,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super({ code, message, details }, status);
  }
}

export class ValidationException extends AppException {
  constructor(issues: ValidationIssue[]) {
    super(
      HttpStatus.UNPROCESSABLE_ENTITY,
      'VALIDATION_ERROR',
      'Request validation failed',
      issues,
    );
  }
}
