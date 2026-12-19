import type { ValidationIssue } from '../common/exceptions/app.exception.js';

const KEY = /^[A-Za-z][A-Za-z0-9_]{0,39}$/;
const TYPES = ['text', 'textarea', 'select', 'number', 'boolean', 'email', 'phone'];
const MAX_FIELDS = 40;

/** Checks a programme's application form definition. null/undefined means "no extra questions". */
export function validateApplicationSchema(schema: unknown): ValidationIssue[] {
  if (schema === null || schema === undefined) return [];
  const bad = (message: string): ValidationIssue[] => [{ field: 'applicationSchema', messages: [message] }];
  if (typeof schema !== 'object' || Array.isArray(schema)) return bad('must be an object like { "fields": [...] }');
  const fields = (schema as { fields?: unknown }).fields;
  if (!Array.isArray(fields)) return bad('must contain a "fields" array');
  if (fields.length > MAX_FIELDS) return bad(`at most ${MAX_FIELDS} fields are allowed`);

  const seen = new Set<string>();
  const messages: string[] = [];
  fields.forEach((raw, i) => {
    const at = `fields[${i}]`;
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) { messages.push(`${at} must be an object`); return; }
    const f = raw as Record<string, unknown>;
    if (typeof f.key !== 'string' || !KEY.test(f.key)) messages.push(`${at}.key must start with a letter and use only letters, digits and _ (max 40)`);
    else if (seen.has(f.key)) messages.push(`${at}.key "${f.key}" is used twice`);
    else seen.add(f.key);
    if (typeof f.label !== 'string' || !f.label.trim() || f.label.length > 200) messages.push(`${at}.label is required (max 200 characters)`);
    if (typeof f.type !== 'string' || !TYPES.includes(f.type)) messages.push(`${at}.type must be one of: ${TYPES.join(', ')}`);
    if (f.required !== undefined && typeof f.required !== 'boolean') messages.push(`${at}.required must be true or false`);
    if (f.type === 'select') {
      const ok = Array.isArray(f.options) && f.options.length > 0 && f.options.length <= 50 && f.options.every((o) => typeof o === 'string' && o.trim() && o.length <= 200);
      if (!ok) messages.push(`${at}.options must be a list of 1-50 non-empty strings for a select`);
    }
    for (const bound of ['maxLength', 'min', 'max'] as const) {
      if (f[bound] !== undefined && (typeof f[bound] !== 'number' || !Number.isFinite(f[bound]))) messages.push(`${at}.${bound} must be a number`);
    }
  });
  return messages.length ? [{ field: 'applicationSchema', messages }] : [];
}
