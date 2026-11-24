export const ACCESS_COOKIE = 'sk_access';
export const REFRESH_COOKIE = 'sk_refresh';
export const CSRF_COOKIE = 'sk_csrf';
export const CSRF_HEADER = 'x-csrf-token';
/** The refresh cookie is only ever sent to the auth endpoints. */
export const REFRESH_COOKIE_PATH = '/api/v1/auth';
export const JWT_ISSUER = 'skilconomy-api';
export const JWT_AUDIENCE = 'skilconomy-web';
/** A rotated-out refresh token used again within this window is a tab race, not theft. */
export const REFRESH_REUSE_GRACE_MS = 10_000;
export const INVITATION_TTL_HOURS = 72;
export const PASSWORD_RESET_TTL_MINUTES = 60;
