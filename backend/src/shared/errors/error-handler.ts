import { randomUUID } from "node:crypto";
import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import { AppError, type ApiErrorDetail } from "./app-error.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof ZodError) {
    const details: ApiErrorDetail[] = error.issues.map((issue) => ({
      field: issue.path.map(String).join(".") || "request",
      message: issue.message,
    }));

    return new AppError(
      422,
      "VALIDATION_ERROR",
      "The submitted information is invalid.",
      details,
    );
  }

  const parserErrorType =
    isRecord(error) && typeof error.type === "string" ? error.type : undefined;

  if (parserErrorType === "entity.parse.failed") {
    return new AppError(
      400,
      "MALFORMED_JSON",
      "The request body contains invalid JSON.",
    );
  }

  if (parserErrorType === "entity.too.large") {
    return new AppError(
      413,
      "PAYLOAD_TOO_LARGE",
      "The request body exceeds the allowed size.",
    );
  }

  return new AppError(
    500,
    "INTERNAL_SERVER_ERROR",
    "An unexpected server error occurred.",
  );
}

export const notFoundHandler: RequestHandler = (_request, _response, next) => {
  next(new AppError(404, "NOT_FOUND", "The requested endpoint was not found."));
};

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  const appError = normalizeError(error);
  const requestIdValue: unknown = response.locals.requestId;
  const requestId = typeof requestIdValue === "string" ? requestIdValue : randomUUID();

  response.status(appError.statusCode).json({
    error: {
      code: appError.code,
      message: appError.message,
      ...(appError.details ? { details: appError.details } : {}),
      requestId,
    },
  });
};
