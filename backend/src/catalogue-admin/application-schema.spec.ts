import { describe, expect, it } from 'vitest';
import { validateApplicationSchema } from './application-schema.js';

const msgs = (s: unknown) => validateApplicationSchema(s).flatMap((i) => i.messages);

describe('validateApplicationSchema', () => {
  it('accepts no schema and a good one', () => {
    expect(validateApplicationSchema(null)).toEqual([]);
    expect(validateApplicationSchema(undefined)).toEqual([]);
    expect(validateApplicationSchema({ fields: [
      { key: 'education', label: 'Highest education', type: 'select', required: true, options: ['SSCE', 'BSc'] },
      { key: 'why', label: 'Why join?', type: 'textarea', maxLength: 500 },
    ] })).toEqual([]);
  });
  it('rejects the wrong shape', () => {
    expect(msgs('x')).toHaveLength(1);
    expect(msgs([])).toHaveLength(1);
    expect(msgs({})).toHaveLength(1);
  });
  it('rejects bad keys, duplicates, types and selects without options', () => {
    const out = msgs({ fields: [
      { key: '1bad', label: 'A', type: 'text' },
      { key: 'ok', label: 'B', type: 'nope' },
      { key: 'ok', label: 'C', type: 'text' },
      { key: 'sel', label: 'D', type: 'select' },
      { key: 'num', label: 'E', type: 'number', min: 'x' },
    ] });
    expect(out.join('|')).toMatch(/fields\[0\]\.key/);
    expect(out.join('|')).toMatch(/fields\[1\]\.type/);
    expect(out.join('|')).toMatch(/used twice/);
    expect(out.join('|')).toMatch(/fields\[3\]\.options/);
    expect(out.join('|')).toMatch(/fields\[4\]\.min/);
  });
  it('limits the number of fields', () => {
    const fields = Array.from({ length: 41 }, (_, i) => ({ key: `f${i}`, label: 'L', type: 'text' }));
    expect(msgs({ fields })).toHaveLength(1);
  });
});
