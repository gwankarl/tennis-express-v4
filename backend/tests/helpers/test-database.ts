import mongoose from "mongoose";
import { afterAll, beforeAll, beforeEach } from "vitest";
import dotenv from "dotenv";
import { resolve } from "node:path";

dotenv.config({
  path: resolve(import.meta.dirname, "../.env.test"),
});

const uri = process.env.MONGODB_TEST_URI;

if (!uri) {
  throw new Error("MONGODB_TEST_URI is required for database-backed tests.");
}

let databaseName: string;

try {
  databaseName = decodeURIComponent(new URL(uri).pathname.replace(/^\/+/, ""));
} catch {
  throw new Error("MONGODB_TEST_URI must be a valid MongoDB connection URI.");
}

if (!databaseName.endsWith("_test")) {
  throw new Error(
    "MONGODB_TEST_URI must point to a database whose name ends in _test.",
  );
}

export const testDatabaseConnection = mongoose.createConnection();

// Import this helper only from database-backed test files. It uses a disposable
// database ending in `_test`, drops that database before each test, and drops
// it again before closing the connection when the test file finishes.
beforeAll(async () => {
  await testDatabaseConnection.openUri(uri);
});

beforeEach(async () => {
  await testDatabaseConnection.dropDatabase();
});

afterAll(async () => {
  try {
    if (testDatabaseConnection.readyState === 1) {
      await testDatabaseConnection.dropDatabase();
    }
  } finally {
    if (testDatabaseConnection.readyState !== 0) {
      await testDatabaseConnection.close();
    }
  }
});
