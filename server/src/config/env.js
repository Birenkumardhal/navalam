import fs from "node:fs";
import path from "node:path";

const file = path.resolve(".env");
if (fs.existsSync(file)) {
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const index = trimmed.indexOf("=");
    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim().replace(/^["']|["']$/g, "");
    if (key && process.env[key] == null) process.env[key] = value;
  }
}

export const env = {
  mongoUri: process.env.MONGO_URI || "",
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || "",
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || "",
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || "",
  adminEmail: process.env.ADMIN_EMAIL || "admin@nalvalam.local",
  adminPassword: process.env.ADMIN_PASSWORD || "Nalvalam@2026",
  // Websites on another domain that may call this API, comma separated, e.g. https://navalam.wildwebdigital.com
  corsOrigins: (process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
};

export function paymentsConfigured() {
  return Boolean(env.razorpayKeyId && env.razorpayKeySecret);
}
