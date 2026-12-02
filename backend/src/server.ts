import { createApp } from "./app.js";
import { connectToDatabase, disconnectFromDatabase } from "./config/database.js";
import { env } from "./config/env.js";
import { logger } from "./shared/logging/logger.js";

const app = createApp();

async function startServer(): Promise<void> {
  // Do not accept requests until the backend has an available database connection.
  await connectToDatabase();

  const server = app.listen(env.PORT, () => {
    logger.info(
      `Tennis-Xpress backend listening on port ${env.PORT} in ${env.NODE_ENV} mode`,
    );
  });

  let shuttingDown = false;

  async function shutdown(signal: NodeJS.Signals): Promise<void> {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    logger.info(`${signal} received. Shutting down.`);

    let shutdownFailed = false;

    // Stop accepting HTTP work before closing the database connection it may need.
    try {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });
    } catch {
      logger.error("Could not close the HTTP server cleanly.");
      shutdownFailed = true;
    }

    try {
      await disconnectFromDatabase();
    } catch {
      logger.error("Could not close the MongoDB connection cleanly.");
      shutdownFailed = true;
    }

    if (shutdownFailed) {
      process.exitCode = 1;
    }
  }

  process.once("SIGINT", () => {
    void shutdown("SIGINT");
  });

  process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
  });
}

void startServer().catch(() => {
  logger.error(
    "Backend startup failed. Check the MongoDB connection configuration and server availability.",
  );
  process.exitCode = 1;
});
