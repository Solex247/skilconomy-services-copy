export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

/** Thrown by providers. `retryable` decides between "try again later" and "give up now". */
export class MailSendError extends Error {
  constructor(
    message: string,
    readonly retryable: boolean,
    /** Seconds the provider asked us to wait (Retry-After), if any. */
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = 'MailSendError';
  }
}

export abstract class MailProvider {
  /** `idempotencyKey` makes a repeated send of the same message a no-op at the provider. */
  abstract send(message: EmailMessage, idempotencyKey: string): Promise<{ id: string | null }>;
}
