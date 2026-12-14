import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import { env } from "./env.js";

let memoryServer;

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) return;
  if (env.mongoUri) {
    await mongoose.connect(env.mongoUri);
    return;
  }
  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const dbPath = path.resolve("data/mongo");
  fs.mkdirSync(dbPath, { recursive: true });
  memoryServer = await MongoMemoryServer.create({
    instance: {
      dbName: "nalvalam",
      dbPath,
      storageEngine: "wiredTiger",
    },
  });
  await mongoose.connect(memoryServer.getUri(), { dbName: "nalvalam" });
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  if (memoryServer) await memoryServer.stop({ doCleanup: false, force: false });
}
