import dotenv from "dotenv";
import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

// Tests use their own local environment file and never inherit backend/.env.
dotenv.config({
  path: resolve(import.meta.dirname, "tests/.env.test"),
});

process.env.NODE_ENV = "test";
// env.ts requires MONGODB_URI even in tests that do not open a database connection.
process.env.MONGODB_URI ??= process.env.MONGODB_TEST_URI;

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    passWithNoTests: true,
    clearMocks: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts"],
    },
  },
});
