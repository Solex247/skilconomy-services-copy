import { randomInt } from 'node:crypto';

// No 0/O/1/I: references get read out over the phone and typed from e-mails.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** e.g. APP-2027-K7M2QX or ORD-2027-9HT4WD. Random, so references cannot be guessed or counted. */
export function generateReference(prefix: 'APP' | 'ORD', year: number): string {
  const code = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
  return `${prefix}-${year}-${code}`;
}
