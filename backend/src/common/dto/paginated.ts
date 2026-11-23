import type { PaginationMeta } from '../interfaces/api-response.interface.js';

/** Return this from a controller to get `data: items` plus `meta.pagination`. */
export class Paginated<T> {
  private constructor(
    readonly items: T[],
    readonly pagination: PaginationMeta,
  ) {}

  static of<T>(items: T[], total: number, page: number, limit: number): Paginated<T> {
    const totalPages = Math.ceil(total / limit);
    return new Paginated(items, {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    });
  }
}
