import type { PaginationMetadata } from "./responses.js";

export interface PaginationInput {
  page: number;
  limit: number;
}

/** Converts the API's one-based page number to a zero-based database skip count. */
export function getPaginationOffset({ page, limit }: PaginationInput): number {
  return (page - 1) * limit;
}

/**
 * Builds API pagination metadata. Empty collections have zero total pages;
 * previous-page availability follows the requested page number.
 */
export function createPaginationMetadata(
  page: number,
  limit: number,
  totalItems: number,
): PaginationMetadata {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}
