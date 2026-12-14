import path from "node:path";
import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { connectDatabase } from "./config/db.js";
import { ensureDatabase } from "./services/seed.js";
import { api } from "./routes/api.js";
import { webhook } from "./controllers/paymentController.js";
import { asyncHandler } from "./utils/asyncHandler.js";
import { errorHandler } from "./middleware/error.js";
import { cors } from "./middleware/cors.js";

export const app = express();
// Render, cPanel and most hosts sit behind one proxy; this keeps rate limits per visitor and secure cookies working.
app.set("trust proxy", 1);

app.use("/api", cors);
app.use("/api", helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.post("/api/payments/webhook", express.raw({ type: "application/json" }), asyncHandler(webhook));
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use("/api", api);
// Files uploaded from the admin. Served here as well so they work when the site runs from `dist`.
app.use("/uploads", express.static(path.resolve("public/uploads"), { maxAge: "7d", fallthrough: true }));
app.use((req, res, next) => {
  if (req.path.startsWith("/api")) {
    if (!res.headersSent) res.status(404).json({ error: "Not found." });
    return;
  }
  next();
});
app.use(errorHandler);

export const ready = connectDatabase().then(() => ensureDatabase());
