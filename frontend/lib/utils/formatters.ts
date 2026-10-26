/**
 * Common formatting utilities for Skilconomy digital platform.
 */

/**
 * Format currency with a specified currency code (default: USD / NGN support)
 */
export function formatCurrency(
  amount: number,
  currency: string = "USD",
  locale: string = "en-US"
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

/**
 * Format date to standard human-readable display
 */
export function formatDate(
  dateInput: string | number | Date,
  options?: Intl.DateTimeFormatOptions,
  locale: string = "en-US"
): string {
  try {
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(locale, options ?? {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  } catch {
    return String(dateInput);
  }
}

/**
 * Format relative time (e.g., "3 days ago", "in 2 hours")
 */
export function formatRelativeTime(
  dateInput: string | number | Date,
  locale: string = "en-US"
): string {
  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return "";

  const now = new Date();
  const diffInSeconds = Math.round((date.getTime() - now.getTime()) / 1000);

  const units: { unit: Intl.RelativeTimeFormatUnit; seconds: number }[] = [
    { unit: "year", seconds: 31536000 },
    { unit: "month", seconds: 2592000 },
    { unit: "week", seconds: 604800 },
    { unit: "day", seconds: 86400 },
    { unit: "hour", seconds: 3600 },
    { unit: "minute", seconds: 60 },
    { unit: "second", seconds: 1 },
  ];

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  for (const { unit, seconds } of units) {
    if (Math.abs(diffInSeconds) >= seconds || unit === "second") {
      const count = Math.round(diffInSeconds / seconds);
      return rtf.format(count, unit);
    }
  }

  return "";
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}...`;
}

/**
 * Capitalize first letter of each word
 */
export function capitalize(text: string): string {
  if (!text) return "";
  return text.charAt(0).toLowerCase() + text.slice(1);
}
