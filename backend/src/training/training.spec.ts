import { describe, expect, it } from 'vitest';
import { validateAnswers } from './application-form.js';
import { computeAdmissionStatus } from './cohort-status.js';
import type { CohortForStatus } from './cohort-status.js';

const NOW = new Date('2026-12-01T12:00:00Z');
const cohort = (over: Partial<CohortForStatus> = {}): CohortForStatus => ({
  status: 'OPEN', capacity: 10, seatsTaken: 0, waitlistEnabled: true,
  applicationOpensAt: null, applicationClosesAt: null, ...over,
});

describe('computeAdmissionStatus', () => {
  it('is OPEN while there are seats', () => expect(computeAdmissionStatus(cohort(), NOW)).toBe('OPEN'));
  it('is WAITLIST when full and the waitlist is on', () =>
    expect(computeAdmissionStatus(cohort({ seatsTaken: 10 }), NOW)).toBe('WAITLIST'));
  it('is CLOSED when full and the waitlist is off', () =>
    expect(computeAdmissionStatus(cohort({ seatsTaken: 10, waitlistEnabled: false }), NOW)).toBe('CLOSED'));
  it.each(['DRAFT', 'CLOSED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])('is CLOSED for cohort status %s', (status) =>
    expect(computeAdmissionStatus(cohort({ status }), NOW)).toBe('CLOSED'));
  it('is CLOSED before the window opens and after it closes', () => {
    expect(computeAdmissionStatus(cohort({ applicationOpensAt: new Date('2026-12-02T00:00:00Z') }), NOW)).toBe('CLOSED');
    expect(computeAdmissionStatus(cohort({ applicationClosesAt: new Date('2026-12-01T12:00:00Z') }), NOW)).toBe('CLOSED');
    expect(computeAdmissionStatus(cohort({ applicationOpensAt: new Date('2026-11-01T00:00:00Z'), applicationClosesAt: new Date('2026-12-31T00:00:00Z') }), NOW)).toBe('OPEN');
  });
});

describe('validateAnswers', () => {
  const schema = {
    fields: [
      { key: 'level', label: 'Level', type: 'select', required: true, options: ['A', 'B'] },
      { key: 'why', label: 'Why', type: 'textarea', required: true, maxLength: 20 },
      { key: 'laptop', label: 'Laptop', type: 'boolean', required: true },
      { key: 'age', label: 'Age', type: 'number', min: 16, max: 80 },
      { key: 'mail', label: 'Mail', type: 'email' },
    ],
  };
  const good = { level: 'A', why: 'I love code', laptop: false };

  it('accepts valid answers and keeps only declared keys', () => {
    const { value, issues } = validateAnswers(schema, { ...good, age: 30 });
    expect(issues).toEqual([]);
    expect(value).toEqual({ ...good, age: 30 });
  });
  it('reports missing required answers (false counts as answered)', () => {
    const { issues } = validateAnswers(schema, {});
    expect(issues.map((i) => i.field).sort()).toEqual(['answers.laptop', 'answers.level', 'answers.why']);
    expect(validateAnswers(schema, good).issues).toEqual([]);
  });
  it('rejects wrong types, bad options and out-of-range numbers', () => {
    const { issues } = validateAnswers(schema, { ...good, level: 'Z', age: 5, mail: 'nope', laptop: 'yes' });
    expect(issues.map((i) => i.field).sort()).toEqual(['answers.age', 'answers.laptop', 'answers.level', 'answers.mail']);
  });
  it('enforces length limits', () => {
    expect(validateAnswers(schema, { ...good, why: 'x'.repeat(21) }).issues[0]?.field).toBe('answers.why');
  });
  it('rejects questions that are not on the form', () => {
    expect(validateAnswers(schema, { ...good, isAdmin: true }).issues[0]).toEqual({
      field: 'answers.isAdmin', messages: ['is not a question on this form'],
    });
  });
  it('strips control characters from text', () => {
    expect(validateAnswers(schema, { ...good, why: 'hel\u0000lo' }).value.why).toBe('hello');
  });
  it('accepts no answers when the programme has no form, but not stray ones', () => {
    expect(validateAnswers(null, undefined)).toEqual({ value: {}, issues: [] });
    expect(validateAnswers(null, { a: 1 }).issues).toHaveLength(1);
  });
  it('rejects non-object answers and oversized payloads', () => {
    expect(validateAnswers(schema, 'text').issues[0]?.field).toBe('answers');
    expect(validateAnswers(schema, { ...good, why: 'x'.repeat(30_000) }).issues[0]?.field).toBe('answers');
  });
  it('ignores malformed field definitions instead of crashing', () => {
    expect(validateAnswers({ fields: [{ key: '1bad', label: 'x', type: 'text' }, null, 5] }, {})).toEqual({ value: {}, issues: [] });
  });
});
