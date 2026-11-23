import { describe, expect, it } from 'vitest';
import { Paginated } from './paginated.js';

describe('Paginated', () => {
  it('computes pagination metadata for a middle page', () => {
    const result = Paginated.of(['a', 'b'], 57, 2, 20);
    expect(result.items).toEqual(['a', 'b']);
    expect(result.pagination).toEqual({
      page: 2,
      limit: 20,
      total: 57,
      totalPages: 3,
      hasNext: true,
      hasPrev: true,
    });
  });

  it('handles the last page and an empty result', () => {
    expect(Paginated.of([], 57, 3, 20).pagination.hasNext).toBe(false);
    expect(Paginated.of([], 0, 1, 20).pagination).toMatchObject({
      total: 0,
      totalPages: 0,
      hasNext: false,
      hasPrev: false,
    });
  });
});
