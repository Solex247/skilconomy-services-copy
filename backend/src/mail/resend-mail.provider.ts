import { Injectable } from '@nestjs/common';
import { MailProvider, MailSendError } from './mail.provider.js';
import type { EmailMessage } from './mail.provider.js';

const ENDPOINT = 'https://api.resend.com/emails';

/** Sends through the Resend REST API with plain fetch: no extra dependency to keep patched. */
@Injectable()
export class ResendMailProvider extends MailProvider {
  constructor(
    private readonly apiKey: string,
    private readonly from: string,
    private readonly fetchImpl: typeof fetch = fetch,
  ) {
    super();
  }

  async send(message: EmailMessage, idempotencyKey: string): Promise<{ id: string | null }> {
    let response: Response;
    try {
      response = await this.fetchImpl(ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey, // a crash between "sent" and "saved" cannot cause a double send
        },
        body: JSON.stringify({
          from: this.from, to: [message.to], subject: message.subject, html: message.html, text: message.text,
          ...(message.replyTo ? { reply_to: message.replyTo } : {}),
        }),
        signal: AbortSignal.timeout(10_000),
      });
    } catch (error) {
      // Network failure or timeout: the message may or may not have been accepted; the idempotency key makes a retry safe.
      throw new MailSendError(`Resend request failed: ${error instanceof Error ? error.message : String(error)}`, true);
    }

    if (response.ok) {
      const body = (await response.json().catch(() => ({}))) as { id?: string };
      return { id: body.id ?? null };
    }

    const detail = await response.text().catch(() => '');
    const retryAfter = Number(response.headers.get('retry-after'));
    const message_ = `Resend responded ${response.status}: ${detail.slice(0, 300)}`;
    // 429 (rate or daily quota) and 5xx are temporary. 401/403 are configuration (bad key, unverified domain):
    // retry, so e-mails go out once it is fixed. Other 4xx mean this message itself is wrong.
    const retryable = response.status === 429 || response.status >= 500 || response.status === 401 || response.status === 403;
    throw new MailSendError(message_, retryable, Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : undefined);
  }
}
