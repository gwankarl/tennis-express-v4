import express, { type Express } from "express";
import type { Server } from "node:http";
import { describe, expect, it } from "vitest";
import { registerTestServer } from "../../../tests/helpers/test-servers.js";
import { AppError } from "./app-error.js";
import { errorHandler } from "./error-handler.js";
import { requestContextMiddleware } from "../http/request-context.js";

function createAsyncErrorTestApp(): Express {
  const app = express();

  app.use(requestContextMiddleware);

  app.get("/expected-error", async () => {
    throw new AppError(409, "CONFLICT", "That state is not allowed.");
  });

  app.get("/unexpected-error", async () => {
    throw new Error("Sensitive internal error details.");
  });

  app.use(errorHandler);

  return app;
}

async function startTestServer(): Promise<string> {
  const server: Server = registerTestServer(
    createAsyncErrorTestApp().listen(0, "127.0.0.1"),
  );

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

describe("async error handling", () => {
  it("sends an AppError through the centralized error handler", async () => {
    const baseUrl = await startTestServer();
    const response = await fetch(`${baseUrl}/expected-error`);
    const body = await response.json();

    expect(response.status).toBe(409);
    expect(body.error).toMatchObject({
      code: "CONFLICT",
      message: "That state is not allowed.",
      requestId: expect.any(String),
    });
  });

  it("converts unexpected async failures to a generic server error", async () => {
    const baseUrl = await startTestServer();
    const response = await fetch(`${baseUrl}/unexpected-error`);
    const body = await response.json();

    expect(response.status).toBe(500);
    expect(body.error).toMatchObject({
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected server error occurred.",
      requestId: expect.any(String),
    });
    expect(JSON.stringify(body)).not.toContain("Sensitive internal error details.");
  });
});
