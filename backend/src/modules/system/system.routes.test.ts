import type { Server } from "node:http";
import { describe, expect, it } from "vitest";
import { createApp } from "../../app.js";
import { registerTestServer } from "../../../tests/helpers/test-servers.js";

describe("GET /health", () => {
  it("returns a successful liveness response", async () => {
    const server: Server = registerTestServer(createApp().listen(0, "127.0.0.1"));

    await new Promise<void>((resolve, reject) => {
      server.once("listening", resolve);
      server.once("error", reject);
    });

    const address = server.address();

    if (!address || typeof address === "string") {
      throw new Error("Could not determine the test server address.");
    }

    const response = await fetch(`http://127.0.0.1:${address.port}/api/v1/health`);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });
});
