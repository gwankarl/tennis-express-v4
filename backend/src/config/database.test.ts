import mongoose from "mongoose";
import { describe, expect, it } from "vitest";
import { testDatabaseConnection } from "../../tests/helpers/test-database.js";

const probeSchema = new mongoose.Schema({
  name: { type: String, required: true },
});

const Probe = testDatabaseConnection.model("Task9IsolationProbe", probeSchema);

describe("test database isolation", () => {
  it("can write to the test database", async () => {
    await Probe.create({ name: "first test" });

    await expect(Probe.countDocuments()).resolves.toBe(1);
  });

  it("starts with an empty database after the previous test", async () => {
    await expect(Probe.countDocuments()).resolves.toBe(0);
  });
});
