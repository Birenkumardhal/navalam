import { env } from "../config/env.js";

// Only needed when the website and the API run on different domains
// (for example the site on navalam.wildwebdigital.com and the API on navalam.onrender.com).
// List the website's address in CORS_ORIGINS. Same-domain and local setups never send a foreign Origin, so nothing changes for them.
export function allowedOrigin(req) {
  const origin = String(req.headers.origin || "").replace(/\/+$/, "");
  if (!origin) return "";
  return env.corsOrigins.includes(origin) ? origin : "";
}

export function cors(req, res, next) {
  const origin = allowedOrigin(req);
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Expose-Headers", "Content-Disposition");
    if (req.method === "OPTIONS") {
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Auth-Mode");
      res.setHeader("Access-Control-Max-Age", "600");
      res.status(204).end();
      return;
    }
  }
  next();
}
