import { randomUUID } from "node:crypto";
import type { RequestHandler } from "express";
import { logger } from "../logging/logger.js";

export const requestContextMiddleware: RequestHandler = (request, response, next) => {
  const requestId = randomUUID();
  const startedAt = Date.now();

  response.locals.requestId = requestId;
  response.setHeader("X-Request-Id", requestId);

  response.on("finish", () => {
    const statusCode = response.statusCode;
    const level = statusCode >= 500 ? "error" : statusCode >= 400 ? "warn" : "info";
    const route = request.route
      ? `${request.baseUrl}${String(request.route.path)}`
      : "unmatched";

    const context = {
      requestId,
      method: request.method,
      route,
      statusCode,
      durationMs: Date.now() - startedAt,
    };

    if (statusCode >= 500) {
      logger.error(context, "HTTP request completed");
    } else if (statusCode >= 400) {
      logger.warn(context, "HTTP request completed");
    } else {
      logger.info(context, "HTTP request completed");
    }
  });

  next();
};
