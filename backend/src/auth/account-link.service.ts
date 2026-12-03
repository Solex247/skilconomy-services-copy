import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/env.validation.js';
import type { PrismaClient } from '../generated/prisma/client.js';
import { OneTimeTokenPurpose, UserStatus } from '../generated/prisma/enums.js';
import { INVITATION_TTL_HOURS } from './auth.constants.js';
import { TokenService } from './token.service.js';

type Client = Pick<PrismaClient, 'oneTimeToken'>;

/** The link a student receives by e-mail: set a password (new account) or just sign in (returning). */
@Injectable()
export class AccountLinkService {
  constructor(
    private readonly tokens: TokenService,
    private readonly config: ConfigService<EnvironmentVariables, true>,
  ) {}

  /**
   * Call inside the business transaction. For an account that has no password yet it invalidates older
   * unused invitations and issues a fresh 72 h one; the raw token only ever appears in the returned link.
   */
  async forStudent(tx: Client, user: { id: string; status: UserStatus }): Promise<{ link: string; needsPassword: boolean }> {
    const base = new URL(this.config.get('INVITATION_URL', { infer: true }));
    if (user.status !== UserStatus.INVITED) return { link: base.origin, needsPassword: false };

    const raw = this.tokens.randomToken();
    await tx.oneTimeToken.updateMany({
      where: { userId: user.id, purpose: OneTimeTokenPurpose.INVITATION, usedAt: null }, data: { usedAt: new Date() },
    });
    await tx.oneTimeToken.create({
      data: {
        userId: user.id, purpose: OneTimeTokenPurpose.INVITATION, tokenHash: this.tokens.hash(raw),
        expiresAt: new Date(Date.now() + INVITATION_TTL_HOURS * 3_600_000),
      },
    });
    base.searchParams.set('token', raw);
    return { link: base.toString(), needsPassword: true };
  }
}
