import { SetMetadata } from '@nestjs/common';

export const SKIP_ENVELOPE_KEY = 'skipEnvelope';

/** Opt a handler out of the { success, data, meta } wrapper (file streams, webhooks, etc.). */
export const SkipEnvelope = () => SetMetadata(SKIP_ENVELOPE_KEY, true);
