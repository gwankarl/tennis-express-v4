import type { Response } from "express";

export interface PaginationMetadata {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export function sendSuccess<T>(response: Response, data: T, statusCode = 200): void {
  response.status(statusCode).json({ data });
}

export function sendCollectionSuccess<T>(
  response: Response,
  data: T[],
  pagination: PaginationMetadata,
): void {
  response.status(200).json({ data, pagination });
}
