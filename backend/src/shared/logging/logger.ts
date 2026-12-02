import pino from "pino";
import { env } from "../../config/env.js";

const usePrettyTransport =
  env.NODE_ENV === "development" && process.stdout.isTTY === true;

// Keep development logs readable in interactive terminals; redirected output stays JSON.
export const logger = pino({
  level: env.NODE_ENV === "development" ? "debug" : "info",
  ...(usePrettyTransport
    ? {
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
          },
        },
      }
    : {}),
});
