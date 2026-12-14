import { Session, User } from "../models/index.js";
import { COOKIE, WEEK, publicUser, requestToken } from "../middleware/auth.js";
import { allowedOrigin } from "../middleware/cors.js";
import { accessFromBody } from "../permissions.js";
import { paginate } from "../utils/paginate.js";
import { hashPassword, hashToken, newToken, verifyPassword } from "../utils/password.js";
import { httpError } from "../utils/slug.js";
import { recordAudit } from "../services/audit.js";

function roleFromBody(body) {
  return body?.role === "super_admin" ? "super_admin" : "content_manager";
}

export async function login(req, res) {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");
  const user = await User.findOne({ email });
  if (!user || !verifyPassword(password, user.passwordHash)) throw httpError(401, "Email or password is incorrect.");
  const token = newToken();
  await Session.create({ tokenHash: hashToken(token), userId: user._id, expiresAt: new Date(Date.now() + WEEK) });
  const crossSite = Boolean(allowedOrigin(req));
  res.cookie(COOKIE, token, crossSite
    ? { httpOnly: true, sameSite: "none", secure: true, path: "/", maxAge: WEEK }
    : { httpOnly: true, sameSite: "lax", path: "/", maxAge: WEEK });
  req.user = user;
  await recordAudit(req, "login", "user", user._id, "Signed in");
  // A site on another domain may not be allowed to keep the cookie (Safari blocks it), so it also gets the token.
  const body = { user: publicUser(user) };
  if (crossSite && req.headers["x-auth-mode"] === "token") body.token = token;
  res.json(body);
}

export async function logout(req, res) {
  const token = requestToken(req);
  if (token) await Session.deleteMany({ tokenHash: hashToken(token) });
  res.clearCookie(COOKIE, { path: "/" });
  if (allowedOrigin(req)) res.clearCookie(COOKIE, { path: "/", sameSite: "none", secure: true });
  res.json({ ok: true });
}

export async function me(req, res) {
  if (!req.user) throw httpError(401, "Sign in required.");
  res.json({ user: publicUser(req.user) });
}

export async function listUsers(req, res) {
  const { docs, pagination } = await paginate(User, {}, req);
  res.json({ users: docs.map(publicUser), pagination });
}

export async function getUser(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) throw httpError(404, "User not found.");
  res.json({ user: publicUser(user) });
}

export async function updateProfile(req, res) {
  const name = String(req.body?.name || "").trim();
  if (!name) throw httpError(400, "Add your name.");
  req.user.name = name.slice(0, 80);
  await req.user.save();
  await recordAudit(req, "update", "user", req.user._id, "Updated profile name");
  res.json({ user: publicUser(req.user) });
}

export async function changePassword(req, res) {
  const currentPassword = String(req.body?.currentPassword || "");
  const password = String(req.body?.password || "");
  if (!verifyPassword(currentPassword, req.user.passwordHash)) throw httpError(400, "Current password is incorrect.");
  if (password.length < 8) throw httpError(400, "Use at least 8 characters.");
  req.user.passwordHash = hashPassword(password);
  await req.user.save();
  await recordAudit(req, "update", "user", req.user._id, "Changed password");
  res.json({ ok: true });
}

export async function updateUser(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) throw httpError(404, "User not found.");
  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const role = roleFromBody(req.body);
  if (!name || !email) throw httpError(400, "Add a name and email.");
  if (role === "super_admin" && req.user.role !== "super_admin") throw httpError(403, "Only a super admin can assign full access.");
  if (String(user._id) === String(req.user._id) && role !== user.role) throw httpError(400, "You cannot change your own role.");
  user.name = name.slice(0, 80);
  user.email = email;
  user.role = role;
  user.access = accessFromBody(req.body, role);
  const password = String(req.body?.password || "");
  if (password) {
    if (password.length < 8) throw httpError(400, "Use at least 8 characters.");
    user.passwordHash = hashPassword(password);
  }
  await user.save();
  await recordAudit(req, "update", "user", user._id, `Updated ${email}`);
  if (String(user._id) === String(req.user._id)) {
    req.user.name = user.name;
    req.user.role = user.role;
    req.user.access = user.access;
  }
  res.json({ user: publicUser(user) });
}

export async function createUser(req, res) {
  const email = String(req.body?.email || "").trim().toLowerCase();
  const name = String(req.body?.name || "").trim();
  const password = String(req.body?.password || "");
  const role = roleFromBody(req.body);
  if (!email || !name || password.length < 8) throw httpError(400, "Add a name, email, and a password of at least 8 characters.");
  if (role === "super_admin" && req.user.role !== "super_admin") throw httpError(403, "Only a super admin can assign full access.");
  const user = await User.create({ email, name, passwordHash: hashPassword(password), role, access: accessFromBody(req.body, role) });
  await recordAudit(req, "create", "user", user._id, `Added ${email} as ${role}`);
  res.status(201).json({ user: publicUser(user) });
}

export async function deleteUser(req, res) {
  if (req.user.role !== "super_admin") throw httpError(403, "Only a super admin can remove a teammate.");
  if (String(req.params.id) === String(req.user._id)) throw httpError(400, "You cannot remove your own account.");
  const user = await User.findById(req.params.id);
  if (!user) throw httpError(404, "User not found.");
  if (user.role === "super_admin") {
    const admins = await User.countDocuments({ role: "super_admin" });
    if (admins <= 1) throw httpError(400, "Keep at least one super admin.");
  }
  await Session.deleteMany({ userId: user._id });
  await user.deleteOne();
  await recordAudit(req, "delete", "user", user._id, user.email);
  res.json({ ok: true });
}
