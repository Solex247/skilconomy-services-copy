import { Injectable, Logger } from '@nestjs/common';
import { MailProvider } from './mail.provider.js';
import type { EmailMessage } from './mail.provider.js';

/** Development only: prints the e-mail (including set-password links) so you can click them locally. */
@Injectable()
export class ConsoleMailProvider extends MailProvider {
  private readonly logger = new Logger('Mail(console)');

  async send(message: EmailMessage, idempotencyKey: string): Promise<{ id: string | null }> {
    this.logger.log(`\n----- E-MAIL ${idempotencyKey} -----\nTo: ${message.to}\nSubject: ${message.subject}\n\n${message.text}\n-----`);
    return { id: `console-${idempotencyKey}` };
  }
}
