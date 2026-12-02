import express, { type Express } from "express";
import { systemRouter } from "./modules/system/system.routes.js";

export function createApp(): Express {
  const app = express();

  app.use(express.json());

  app.use("/api/v1", systemRouter);

  return app;
}
