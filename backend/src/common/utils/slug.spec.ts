import { describe, expect, it } from 'vitest';
import { SLUG_PATTERN, slugify } from './slug.js';

describe('slugify', () => {
  it('makes clean URL slugs', () => {
    expect(slugify('Web & Mobile Apps!')).toBe('web-and-mobile-apps');
    expect(slugify('  Café   Déjà-vu  ')).toBe('cafe-deja-vu');
    expect(slugify('Full-Stack Development (12 weeks)')).toBe('full-stack-development-12-weeks');
  });
  it('returns an empty string when nothing usable is left', () => {
    expect(slugify('!!!')).toBe('');
  });
  it('never exceeds 80 characters or ends with a hyphen', () => {
    const s = slugify('a'.repeat(79) + ' b');
    expect(s.length).toBeLessThanOrEqual(80);
    expect(s.endsWith('-')).toBe(false);
  });
  it('produces valid slugs', () => {
    expect(SLUG_PATTERN.test(slugify('Data Science 2027'))).toBe(true);
  });
});
