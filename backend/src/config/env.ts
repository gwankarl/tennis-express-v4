import dotenv from "dotenv";
import { resolve } from "node:path";
import { z } from "zod";

const requestedNodeEnv = process.env.NODE_ENV ?? "development";

if (requestedNodeEnv === "development") {
  dotenv.config({
    path: resolve(import.meta.dirname, "../../.env"),
  });
}

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  MONGODB_URI: z.string().min(1),
  CORS_ORIGINS: z.string().default("http://localhost:5173"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const details = result.error.issues
    .map((issue) => {
      const key = issue.path.map(String).join(".") || "environment";
      return `- ${key}: ${issue.message}`;
    })
    .join("\n");

  throw new Error(`Invalid environment configuration:\n${details}`);
}

export const env = result.data;
