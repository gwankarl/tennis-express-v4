import { describe, expect, it } from "vitest";
import { createPaginationMetadata, getPaginationOffset } from "./pagination.js";

describe("getPaginationOffset", () => {
  it("calculates the number of items to skip", () => {
    expect(getPaginationOffset({ page: 1, limit: 20 })).toBe(0);
    expect(getPaginationOffset({ page: 3, limit: 20 })).toBe(40);
  });
});

describe("createPaginationMetadata", () => {
  it("creates metadata for a collection with multiple pages", () => {
    expect(createPaginationMetadata(2, 20, 45)).toEqual({
      page: 2,
      limit: 20,
      totalItems: 45,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: true,
    });
  });

  it("returns zero total pages for an empty collection", () => {
    expect(createPaginationMetadata(1, 20, 0)).toEqual({
      page: 1,
      limit: 20,
      totalItems: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    });
  });
});
