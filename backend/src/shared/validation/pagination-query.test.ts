import { describe, expect, it } from "vitest";
import { paginationQuerySchema } from "./pagination-query.js";

describe("paginationQuerySchema", () => {
  it("uses the default page and limit when they are omitted", () => {
    expect(paginationQuerySchema.parse({})).toEqual({
      page: 1,
      limit: 20,
    });
  });

  it("converts valid query strings to numbers", () => {
    expect(paginationQuerySchema.parse({ page: "2", limit: "25" })).toEqual({
      page: 2,
      limit: 25,
    });
  });

  it.each([
    { page: "0" },
    { page: "-1" },
    { page: "1.5" },
    { page: "abc" },
    { limit: "0" },
    { limit: "101" },
    { limit: "2.5" },
  ])("rejects invalid pagination values: %o", (query) => {
    expect(paginationQuerySchema.safeParse(query).success).toBe(false);
  });
});
