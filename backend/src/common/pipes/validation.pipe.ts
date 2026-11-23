import { ValidationPipe } from '@nestjs/common';
import type { ValidationError } from '@nestjs/common';
import { ValidationException } from '../exceptions/app.exception.js';
import type { ValidationIssue } from '../exceptions/app.exception.js';

export function flattenValidationErrors(
  errors: ValidationError[],
  parent = '',
): ValidationIssue[] {
  return errors.flatMap((error) => {
    const field = parent ? `${parent}.${error.property}` : error.property;
    const own: ValidationIssue[] = error.constraints
      ? [{ field, messages: Object.values(error.constraints) }]
      : [];
    const nested = error.children?.length ? flattenValidationErrors(error.children, field) : [];
    return [...own, ...nested];
  });
}

export function createValidationPipe(): ValidationPipe {
  return new ValidationPipe({
    whitelist: true, // strip unknown properties
    forbidNonWhitelisted: true, // ...and reject requests that send them
    transform: true,
    exceptionFactory: (errors) => new ValidationException(flattenValidationErrors(errors)),
  });
}
