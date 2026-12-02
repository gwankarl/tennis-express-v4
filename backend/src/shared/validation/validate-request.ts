import type { RequestHandler, Response } from "express";
import { z } from "zod";

export type ValidationSource = "body" | "params" | "query";

type ValidatedRequestData = Partial<Record<ValidationSource, unknown>>;

declare global {
  namespace Express {
    interface Locals {
      validatedRequest?: ValidatedRequestData;
    }
  }
}

export function validateRequest<TSchema extends z.ZodType>(
  schema: TSchema,
  source: ValidationSource,
): RequestHandler {
  return (request, response, next) => {
    const input =
      source === "body"
        ? request.body
        : source === "params"
          ? request.params
          : request.query;

    const result = schema.safeParse(input);

    if (!result.success) {
      next(result.error);
      return;
    }

    response.locals.validatedRequest = {
      ...response.locals.validatedRequest,
      [source]: result.data,
    };

    next();
  };
}

export function getValidatedRequestData<TSchema extends z.ZodType>(
  response: Response,
  source: ValidationSource,
  _schema: TSchema,
): z.output<TSchema> {
  // The schema argument supplies the output type; validateRequest already ran it at runtime.
  const validatedData = response.locals.validatedRequest;

  if (!validatedData || !(source in validatedData)) {
    throw new Error(`No validated request ${source} data is available.`);
  }

  return validatedData[source] as z.output<TSchema>;
}
