import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "../shared/logging/logger.js";

mongoose.connection.on("error", () => {
  logger.error("MongoDB reported a connection error.");
});

mongoose.connection.on("disconnected", () => {
  logger.warn("MongoDB connection lost. Mongoose will attempt to reconnect.");
});

mongoose.connection.on("reconnected", () => {
  logger.info("MongoDB connection restored.");
});

export async function connectToDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.MONGODB_URI);
    logger.info("Connected to MongoDB.");
  } catch {
    throw new Error(
      "Could not connect to MongoDB. Check MONGODB_URI and make sure MongoDB is running.",
    );
  }
}

export async function disconnectFromDatabase(): Promise<void> {
  await mongoose.disconnect();
  logger.info("Disconnected from MongoDB.");
}
