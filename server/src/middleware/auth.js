import { Session, User } from "../models/index.js";
import { hashToken } from "../utils/password.js";
import { httpError } from "../utils/slug.js";
import { hasModule, resolveAccess } from "../permissions.js";

export const COOKIE = "nvf_session";
export const WEEK = 7 * 24 * 60 * 60 * 1000;

/** The session token from the cookie, or from "Authorization: Bearer …" when the site runs on another domain. */
export function requestToken(req) {
  const cookie = req.cookies?.[COOKIE];
  if (cookie) return cookie;
  const header = String(req.headers.authorization || "");
  return header.startsWith("Bearer ") ? header.slice(7).trim() : "";
}

export async function currentUser(req) {
  const token = requestToken(req);
  if (!token) return null;
  const session = await Session.findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } });
  if (!session) return null;
  return User.findById(session.userId);
}

export async function attachUser(req, _res, next) {
  try {
    req.user = await currentUser(req);
    next();
  } catch (error) {
    next(error);
  }
}

export function requireAdmin(req, _res, next) {
  if (!req.user) return next(httpError(401, "Sign in required."));
  next();
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) return next(httpError(401, "Sign in required."));
    if (!roles.includes(req.user.role)) return next(httpError(403, "You do not have permission for this action."));
    next();
  };
}

export function requireModule(key) {
  return (req, _res, next) => {
    if (!req.user) return next(httpError(401, "Sign in required."));
    if (!hasModule(req.user, key)) return next(httpError(403, "You do not have permission for this action."));
    next();
  };
}

export function requireAnyModule(...keys) {
  return (req, _res, next) => {
    if (!req.user) return next(httpError(401, "Sign in required."));
    if (!keys.some((key) => hasModule(req.user, key))) return next(httpError(403, "You do not have permission for this action."));
    next();
  };
}

export function publicUser(user) {
  return { id: String(user._id), email: user.email, name: user.name, role: user.role, access: resolveAccess(user) };
}
