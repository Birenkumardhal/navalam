// One place for every call to the Express API.
//
// Same domain (local `npm run dev`, local `npm start`, or a host that runs server/start.js):
//   requests go to relative /api/... paths, exactly as before.
// Split hosting (static site on one domain, API on another, e.g. navalam.onrender.com):
//   set VITE_API_URL in .env.production before `npm run build`. Requests then go to that address,
//   uploaded files (/uploads/...) are loaded from it, and the admin session is sent as a token.
//   Localhost always uses the local server, so a local build never talks to the live API by accident.

const configured = String(import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

function resolveBase() {
  if (!configured || typeof window === "undefined") return "";
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host === "::1") return "";
  try {
    if (new URL(configured).origin === window.location.origin) return "";
  } catch {
    return "";
  }
  return configured;
}

export const API_BASE = resolveBase();
const crossOrigin = Boolean(API_BASE);
const TOKEN_KEY = "nvf_session_token";
const DEFAULT_TIMEOUT = 45000;

function readToken() {
  try {
    return crossOrigin ? window.localStorage.getItem(TOKEN_KEY) || "" : "";
  } catch {
    return "";
  }
}

function writeToken(token) {
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Private mode without storage: the cookie may still work.
  }
}

/** Full address for an API path such as /api/posts. */
export function apiUrl(path) {
  return crossOrigin && typeof path === "string" && path.startsWith("/") ? `${API_BASE}${path}` : path;
}

/** Address for an uploaded file. Built-in images (/images/...) always come from the website itself. */
export function assetUrl(src) {
  return crossOrigin && typeof src === "string" && src.startsWith("/uploads/") ? `${API_BASE}${src}` : src;
}

// Uploaded files are stored as /uploads/... . On a split host, show them from the API domain,
// and store them back without the domain so the data stays portable.
function withRemoteUploads(value) {
  if (!crossOrigin) return value;
  if (typeof value === "string") return assetUrl(value);
  if (Array.isArray(value)) return value.map(withRemoteUploads);
  if (value && typeof value === "object") {
    const next = {};
    for (const [key, item] of Object.entries(value)) next[key] = withRemoteUploads(item);
    return next;
  }
  return value;
}

function withLocalUploads(body) {
  if (!crossOrigin || typeof body !== "string") return body;
  return body.split(`${API_BASE}/uploads/`).join("/uploads/");
}

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.status = status;
  }
}

/**
 * fetch() for the API with a timeout, so no loader waits forever.
 * Returns the Response. Prefer api() below, which also reads the JSON.
 */
export async function apiFetch(path, options = {}) {
  const { timeout = DEFAULT_TIMEOUT, signal, headers, body, ...rest } = options;
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeout);
  const onAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener("abort", onAbort, { once: true });
  }

  const token = readToken();
  const finalHeaders = {
    ...(body && !(body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(crossOrigin && path === "/api/auth/login" ? { "X-Auth-Mode": "token" } : {}),
    ...(headers || {}),
  };

  try {
    return await fetch(apiUrl(path), {
      ...rest,
      body: withLocalUploads(body),
      headers: finalHeaders,
      credentials: crossOrigin ? "include" : rest.credentials || "same-origin",
      signal: controller.signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    if (timedOut) throw new ApiError("The server is taking too long to respond. Please try again in a moment.");
    throw new ApiError("We could not reach the server. Check your connection and try again.");
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener?.("abort", onAbort);
  }
}

/** Calls the API and returns its JSON. Throws ApiError with a readable message on any failure. */
export async function api(path, options = {}) {
  const response = await apiFetch(path, options);
  const type = response.headers.get("content-type") || "";
  // A web page instead of JSON means /api is not reaching the Node server (see CHANGES-round10.md).
  if (!type.includes("application/json")) {
    throw new ApiError(
      response.ok
        ? "The website could not reach its data service. Please try again later."
        : `Request failed (${response.status}).`,
      response.status,
    );
  }
  const data = await response.json().catch(() => null);
  if (!data) throw new ApiError("The server sent an unreadable response.", response.status);
  if (!response.ok) {
    if (response.status === 401 && crossOrigin) writeToken("");
    throw new ApiError(data.error || "Request failed.", response.status);
  }
  if (path === "/api/auth/login" && data.token) {
    writeToken(data.token);
    delete data.token;
  }
  if (path === "/api/auth/logout") writeToken("");
  return withRemoteUploads(data);
}

/** Downloads a file from the API (used for CSV exports) with the admin session attached. */
export async function downloadFile(path, fallbackName = "download") {
  const response = await apiFetch(path, { timeout: 120000 });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new ApiError(data.error || "Download failed.", response.status);
  }
  const blob = await response.blob();
  const disposition = response.headers.get("content-disposition") || "";
  const name = /filename="?([^";]+)"?/i.exec(disposition)?.[1] || fallbackName;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function inr(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
