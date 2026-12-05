import type { PrismaClient } from '../generated/prisma/client.js';

export const PAYMENT_BANK_DETAILS_KEY = 'payment.bank_details';
export const PAYMENT_DEADLINE_DAYS_KEY = 'payment.deadline_days';
export const PAYMENT_ALERT_RECIPIENTS_KEY = 'payments.notification_emails';
/** Used until the product owner confirms 5 or 7 days; change it with the platform setting, no deploy needed. */
export const DEFAULT_DEADLINE_DAYS = 7;
/** A student may upload at most this many proofs per order (rejected ones included). */
/** When Finance rejects a proof, the student gets at least this long to send a new one. */
export const REJECTION_GRACE_HOURS = 48;
export const MAX_PROOF_ATTEMPTS = 3;

export interface BankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
  sortCode: string | null;
}

export interface PaymentSettings {
  bank: BankDetails | null;
  deadlineDays: number;
}

const text = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);

export function parseBankDetails(value: unknown): BankDetails | null {
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  const bankName = text(v.bankName);
  const accountName = text(v.accountName);
  const accountNumber = text(v.accountNumber);
  if (!bankName || !accountName || !accountNumber) return null; // sort code is optional
  return { bankName, accountName, accountNumber, sortCode: text(v.sortCode) };
}

export function parseDeadlineDays(value: unknown): number {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= 90 ? n : DEFAULT_DEADLINE_DAYS;
}

/** Bank details live in the database (platform_settings), never in code or seed files. */
export async function loadPaymentSettings(client: Pick<PrismaClient, 'platformSetting'>): Promise<PaymentSettings> {
  const rows = await client.platformSetting.findMany({
    where: { key: { in: [PAYMENT_BANK_DETAILS_KEY, PAYMENT_DEADLINE_DAYS_KEY] } },
  });
  const get = (key: string) => rows.find((r) => r.key === key)?.value;
  return { bank: parseBankDetails(get(PAYMENT_BANK_DETAILS_KEY)), deadlineDays: parseDeadlineDays(get(PAYMENT_DEADLINE_DAYS_KEY)) };
}
