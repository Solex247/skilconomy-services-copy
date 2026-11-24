import type { UserType } from '../generated/prisma/enums.js';

/** What guards put on `request.user` after a successful authentication. */
export interface AuthenticatedUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  type: UserType;
  sessionId: string;
  roles: string[];
  permissions: string[];
}

declare module 'express-serve-static-core' {
  interface Request {
    user?: AuthenticatedUser;
  }
}
