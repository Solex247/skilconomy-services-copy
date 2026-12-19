import { describe, expect, it } from 'vitest';
import { DEFAULT_DEADLINE_DAYS, parseBankDetails, parseDeadlineDays } from './payment-settings.js';

describe('parseBankDetails', () => {
  it('needs bank name, account name and number; sort code is optional', () => {
    expect(parseBankDetails({ bankName: ' GTB ', accountName: 'Skilconomy Ltd', accountNumber: '0123456789' }))
      .toEqual({ bankName: 'GTB', accountName: 'Skilconomy Ltd', accountNumber: '0123456789', sortCode: null });
    expect(parseBankDetails({ bankName: 'GTB', accountName: 'X', accountNumber: '1', sortCode: '058' })?.sortCode).toBe('058');
  });
  it('returns null for incomplete or wrong-shaped values', () => {
    expect(parseBankDetails({ bankName: 'GTB', accountName: 'X' })).toBeNull();
    expect(parseBankDetails('Account 123')).toBeNull();
    expect(parseBankDetails(null)).toBeNull();
  });
});

describe('parseDeadlineDays', () => {
  it('accepts sensible whole numbers and falls back to the default otherwise', () => {
    expect(parseDeadlineDays(5)).toBe(5);
    expect(parseDeadlineDays('7')).toBe(7);
    for (const bad of [undefined, 0, -1, 2.5, 'soon', 365]) expect(parseDeadlineDays(bad)).toBe(DEFAULT_DEADLINE_DAYS);
  });
});
