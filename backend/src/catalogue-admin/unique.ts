import { HttpStatus } from '@nestjs/common';
import { AppException, ValidationException } from '../common/exceptions/app.exception.js';
import { slugify } from '../common/utils/slug.js';
import { Prisma } from '../generated/prisma/client.js';

/** Runs a write and turns a unique-constraint failure into a clear 409 with our own error code. */
export async function uniqueGuard<T>(write: () => Promise<T>, code: string, message: string): Promise<T> {
  try {
    return await write();
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new AppException(HttpStatus.CONFLICT, code, message);
    }
    throw error;
  }
}

/** The slug staff typed, or one made from the name. */
export function slugFor(slug: string | undefined, name: string): string {
  const value = slug ?? slugify(name);
  if (!value) throw new ValidationException([{ field: 'slug', messages: ['Could not make a slug from the name; send a slug'] }]);
  return value;
}
