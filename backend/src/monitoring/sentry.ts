import * as Sentry from '@sentry/node';

/**
 * Error monitoring. Does nothing unless SENTRY_DSN is set, so local development and tests are unaffected.
 * We only report server-side failures (5xx, crashes, dead e-mails): no tracing, no request bodies, no cookies,
 * no user details, so applicants' data and session tokens never leave our systems.
 */
export function initSentry(env: NodeJS.ProcessEnv): boolean {
  const dsn = env.SENTRY_DSN?.trim();
  if (!dsn) return false;
  Sentry.init({
    dsn,
    environment: env.SENTRY_ENVIRONMENT?.trim() || env.NODE_ENV || 'development',
    // Render sets RENDER_GIT_COMMIT on every deploy, so errors are tied to the exact release.
    release: env.SENTRY_RELEASE?.trim() || env.RENDER_GIT_COMMIT || undefined,
    sendDefaultPii: false,
    tracesSampleRate: 0,
    beforeSend: scrubEvent,
  });
  return true;
}

const SENSITIVE_HEADERS = ['authorization', 'cookie', 'set-cookie', 'x-csrf-token', 'x-forwarded-for', 'x-real-ip'];

/** Last line of defence: strips anything personal or secret from an event before it is sent. */
export function scrubEvent<T extends Sentry.ErrorEvent>(event: T): T {
  if (event.request) {
    delete event.request.cookies;
    delete event.request.data;
    delete event.request.query_string;
    if (event.request.headers) {
      for (const name of Object.keys(event.request.headers)) {
        if (SENSITIVE_HEADERS.includes(name.toLowerCase())) delete event.request.headers[name];
      }
    }
  }
  delete event.user;
  return event;
}

export interface ServerErrorContext {
  requestId: string;
  method: string;
  path: string; // already without the query string
  status: number;
  code: string;
}

/** Called by the exception filter for 5xx responses. Search Sentry by the requestId a user reports. */
export function captureServerError(exception: unknown, ctx: ServerErrorContext): void {
  Sentry.withScope((scope) => {
    scope.setTag('requestId', ctx.requestId);
    scope.setTag('errorCode', ctx.code);
    scope.setTag('httpStatus', String(ctx.status));
    scope.setContext('request', { method: ctx.method, path: ctx.path });
    Sentry.captureException(exception);
  });
}

/** For background work that fails without an HTTP request, e.g. an e-mail that ran out of retries. */
export function captureBackgroundProblem(message: string, tags: Record<string, string>): void {
  Sentry.withScope((scope) => {
    for (const [key, value] of Object.entries(tags)) scope.setTag(key, value);
    Sentry.captureMessage(message, 'error');
  });
}

/** Sends anything still queued before the process exits (deploys send SIGTERM). */
export async function closeSentry(): Promise<void> {
  await Sentry.close(2000);
}
