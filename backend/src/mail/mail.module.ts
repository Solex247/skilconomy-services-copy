import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/env.validation.js';
import { ConsoleMailProvider } from './console-mail.provider.js';
import { MailProvider } from './mail.provider.js';
import { OutboxWorker } from './outbox.worker.js';
import { ResendMailProvider } from './resend-mail.provider.js';

export function createMailProvider(config: ConfigService<EnvironmentVariables, true>): MailProvider {
  const driver = config.get('MAIL_DRIVER', { infer: true });
  if (driver === 'resend') {
    const key = config.get('RESEND_API_KEY', { infer: true });
    if (!key) throw new Error('MAIL_DRIVER=resend requires RESEND_API_KEY');
    return new ResendMailProvider(key, config.get('MAIL_FROM', { infer: true }));
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('MAIL_DRIVER=console is not allowed in production. Set MAIL_DRIVER=resend.');
  }
  return new ConsoleMailProvider();
}

@Module({
  providers: [
    { provide: MailProvider, inject: [ConfigService], useFactory: createMailProvider },
    OutboxWorker,
  ],
  exports: [OutboxWorker],
})
export class MailModule {}
