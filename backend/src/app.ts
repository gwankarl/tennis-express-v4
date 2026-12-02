import cors, { type CorsOptions } from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { systemRouter } from "./modules/system/system.routes.js";
import { errorHandler, notFoundHandler } from "./shared/errors/error-handler.js";
import { requestContextMiddleware } from "./shared/http/request-context.js";

// CORS_ORIGINS contains the comma-separated browser-origin allowlist.
const allowedOrigins = new Set(
  env.CORS_ORIGINS.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

// Cookie credentials remain disabled until cookie-based authentication is approved.
const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin) {
      // Requests without an Origin header continue without CORS response headers.
      callback(null, false);
      return;
    }

    callback(null, allowedOrigins.has(origin));
  },
  methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

export function createApp(): Express {
  const app = express();

  const helmetOptions =
    env.NODE_ENV === "production" ? {} : { strictTransportSecurity: false };

  app.use(requestContextMiddleware);
  app.use(helmet(helmetOptions));
  app.use(cors(corsOptions));
  app.use(express.json({ limit: "100kb" }));
  app.use("/api/v1", systemRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
