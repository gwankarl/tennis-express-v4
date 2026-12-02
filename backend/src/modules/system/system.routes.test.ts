import type { Server } from "node:http";
import { describe, expect, it } from "vitest";
import { createApp } from "../../app.js";
import { registerTestServer } from "../../../tests/helpers/test-servers.js";

async function startTestServer(): Promise<string> {
  const server: Server = registerTestServer(createApp().listen(0, "127.0.0.1"));

  await new Promise<void>((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });

  const address = server.address();

  if (!address || typeof address === "string") {
    throw new Error("Could not determine the test server address.");
  }

  return `http://127.0.0.1:${address.port}`;
}

describe("system routes and middleware", () => {
  it("returns a successful liveness response with security headers", async () => {
    const baseUrl = await startTestServer();
    const response = await fetch(`${baseUrl}/api/v1/health`);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ data: { status: "ok" } });
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("x-powered-by")).toBeNull();
  });

  it("allows a preflight request from the configured frontend origin", async () => {
    const baseUrl = await startTestServer();
    const response = await fetch(`${baseUrl}/api/v1/health`, {
      method: "OPTIONS",
      headers: {
        Origin: "http://localhost:5173",
        "Access-Control-Request-Method": "GET",
        "Access-Control-Request-Headers": "authorization,content-type",
      },
    });

    expect(response.status).toBe(204);
    expect(response.headers.get("access-control-allow-origin")).toBe(
      "http://localhost:5173",
    );
    expect(response.headers.get("access-control-allow-methods")).toContain("GET");
    expect(response.headers.get("access-control-allow-credentials")).toBeNull();
  });

  it("does not grant CORS access to an unconfigured origin", async () => {
    const baseUrl = await startTestServer();
    const response = await fetch(`${baseUrl}/api/v1/health`, {
      headers: {
        Origin: "https://unapproved.example",
      },
    });

    expect(response.status).toBe(200);
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
  });
});
