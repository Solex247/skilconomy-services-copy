import { Transform } from 'class-transformer';

/** Removes control characters and normalises Unicode. Newlines and tabs survive when `multiline` is set. */
export function cleanText(value: unknown, multiline = false): unknown {
  if (typeof value !== 'string') return value;
  const controls = multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(controls, '').normalize('NFC').trim();
}

/** Single-line text (names, titles). */
export const CleanText = () => Transform(({ value }: { value: unknown }) => cleanText(value));
/** Multi-line text (messages). */
export const CleanMultiline = () => Transform(({ value }: { value: unknown }) => cleanText(value, true));
export const NormalizeEmail = () =>
  Transform(({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim().toLowerCase() : value));

export function isValidTimeZone(zone: string): boolean {
  try {
    new Intl.DateTimeFormat('en', { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

/** Prisma Decimal to a fixed 2-decimal string (JSON has no decimal type; floats lose cents). */
export function formatMoney(amount: { toFixed(digits: number): string } | null): string | null {
  return amount ? amount.toFixed(2) : null;
}
