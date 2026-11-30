import { cleanText } from '../common/transformers/text.transformers.js';
import type { ValidationIssue } from '../common/exceptions/app.exception.js';

/**
 * The application form of a programme is data (Programme.applicationSchema), so staff can change
 * the questions without a deploy. Answers are validated against it on the server.
 */
export type FormFieldType = 'text' | 'textarea' | 'select' | 'number' | 'boolean' | 'email' | 'phone';

export interface FormField {
  key: string;
  label: string;
  type: FormFieldType;
  required?: boolean;
  options?: string[]; // select
  maxLength?: number; // text, textarea
  min?: number; // number
  max?: number; // number
}

const KEY = /^[A-Za-z][A-Za-z0-9_]{0,39}$/;
const TYPES: FormFieldType[] = ['text', 'textarea', 'select', 'number', 'boolean', 'email', 'phone'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+0-9()\-.\s]{7,25}$/;
export const MAX_ANSWERS_BYTES = 20_000;

/** Reads the stored JSON defensively. Anything malformed is ignored rather than crashing a request. */
export function readFormFields(schema: unknown): FormField[] {
  const raw = (schema as { fields?: unknown } | null)?.fields;
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (f): f is FormField =>
      typeof f === 'object' && f !== null &&
      typeof (f as FormField).key === 'string' && KEY.test((f as FormField).key) &&
      typeof (f as FormField).label === 'string' && TYPES.includes((f as FormField).type),
  );
}

export function validateAnswers(
  schema: unknown,
  answers: unknown,
): { value: Record<string, unknown>; issues: ValidationIssue[] } {
  const fields = readFormFields(schema);
  const issues: ValidationIssue[] = [];
  const input: Record<string, unknown> =
    answers && typeof answers === 'object' && !Array.isArray(answers) ? (answers as Record<string, unknown>) : {};

  if (answers !== undefined && answers !== null && (typeof answers !== 'object' || Array.isArray(answers))) {
    return { value: {}, issues: [{ field: 'answers', messages: ['answers must be an object'] }] };
  }
  if (JSON.stringify(input).length > MAX_ANSWERS_BYTES) {
    return { value: {}, issues: [{ field: 'answers', messages: ['answers are too large'] }] };
  }

  const known = new Set(fields.map((f) => f.key));
  for (const key of Object.keys(input)) {
    if (!known.has(key)) issues.push({ field: `answers.${key}`, messages: ['is not a question on this form'] });
  }

  const value: Record<string, unknown> = {};
  for (const field of fields) {
    const name = `answers.${field.key}`;
    let raw = input[field.key];
    if (typeof raw === 'string') raw = cleanText(raw, field.type === 'textarea');
    if (raw === undefined || raw === null || raw === '') {
      if (field.required) issues.push({ field: name, messages: [`${field.label} is required`] });
      continue;
    }
    const problem = checkValue(field, raw);
    if (problem) issues.push({ field: name, messages: [problem] });
    else value[field.key] = raw;
  }
  return { value, issues };
}

function checkValue(field: FormField, raw: unknown): string | null {
  switch (field.type) {
    case 'text':
    case 'textarea': {
      if (typeof raw !== 'string') return 'must be text';
      const max = field.maxLength ?? (field.type === 'textarea' ? 2000 : 200);
      return raw.length > max ? `must be at most ${max} characters` : null;
    }
    case 'select':
      return typeof raw === 'string' && field.options?.includes(raw) ? null : 'must be one of the listed options';
    case 'email':
      return typeof raw === 'string' && raw.length <= 254 && EMAIL.test(raw) ? null : 'must be a valid e-mail address';
    case 'phone':
      return typeof raw === 'string' && PHONE.test(raw) ? null : 'must be a valid phone number';
    case 'number':
      if (typeof raw !== 'number' || !Number.isFinite(raw)) return 'must be a number';
      if (field.min !== undefined && raw < field.min) return `must be at least ${field.min}`;
      if (field.max !== undefined && raw > field.max) return `must be at most ${field.max}`;
      return null;
    case 'boolean':
      return typeof raw === 'boolean' ? null : 'must be true or false';
  }
}
