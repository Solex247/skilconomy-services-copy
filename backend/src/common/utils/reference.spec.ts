import { describe, expect, it } from 'vitest';
import { generateReference } from './reference.js';

describe('generateReference', () => {
  it('has the expected shape and an unambiguous alphabet', () => {
    for (let i = 0; i < 200; i++) expect(generateReference('ORD', 2027)).toMatch(/^ORD-2027-[A-HJ-NP-Z2-9]{6}$/);
  });
  it('is not repeated across many calls', () => {
    const seen = new Set(Array.from({ length: 2000 }, () => generateReference('APP', 2027)));
    expect(seen.size).toBe(2000);
  });
});
