import { Router } from "express";
import rateLimit from "express-rate-limit";
import { asyncHandler } from "../utils/asyncHandler.js";
import { attachUser, requireAdmin, requireAnyModule, requireModule, requireRole } from "../middleware/auth.js";
import { MODULES } from "../permissions.js";
import * as auth from "../controllers/authController.js";
import * as content from "../controllers/contentController.js";
import * as payments from "../controllers/paymentController.js";
import * as menus from "../controllers/menuController.js";

const limit = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false });

export const api = Router();
api.use(attachUser);

// Open https://<api-address>/api/health after a deploy: "version" shows which round of code the server runs.
export const API_VERSION = "round-11";
api.get("/health", (_req, res) => res.json({ ok: true, version: API_VERSION, features: ["menus", "permissions", "cors"] }));
api.post("/auth/login", limit, asyncHandler(auth.login));
api.post("/auth/logout", asyncHandler(auth.logout));
api.get("/auth/me", asyncHandler(auth.me));

api.get("/posts", asyncHandler(content.listPosts));
api.get("/posts/:slug", asyncHandler(content.getPost));
api.get("/causes", asyncHandler((req, res, next) => {
  req.publicOnly = true;
  return content.listCauses(req, res, next);
}));
api.get("/causes/:slug", asyncHandler(content.getCause));
api.post("/leads", limit, asyncHandler(content.createLead));
api.get("/donations/:id/receipt", asyncHandler(content.receipt));
api.post("/payments/create-order", limit, asyncHandler(payments.createOrder));
api.post("/payments/verify", asyncHandler(payments.verifyPayment));
api.post("/payments/demo-confirm", limit, asyncHandler(payments.demoConfirm));
api.post("/payments/demo-fail", limit, asyncHandler(payments.demoFail));
api.get("/settings", asyncHandler(content.getSettings));
api.get("/menus/:slug", asyncHandler(menus.publicMenu));

const admin = Router();
admin.use(requireAdmin);
admin.get("/permissions", (_req, res) => res.json({ modules: MODULES }));
admin.get("/dashboard", requireModule("dashboard"), asyncHandler(content.dashboard));
admin.get("/summary", requireModule("dashboard"), asyncHandler(content.dashboard));
admin.post("/uploads", requireAnyModule("posts", "causes", "settings"), content.upload.single("file"), asyncHandler(content.saveUpload));

admin.get("/posts", requireModule("posts"), asyncHandler((req, res, next) => {
  req.query.all = "1";
  return content.listPosts(req, res, next);
}));
admin.get("/posts/:id", requireModule("posts"), asyncHandler(content.getPostById));
admin.post("/posts", requireModule("posts"), asyncHandler(content.savePost));
admin.put("/posts/:id", requireModule("posts"), asyncHandler(content.savePost));
admin.delete("/posts/:id", requireModule("posts"), asyncHandler(content.deletePost));

admin.get("/causes", requireModule("causes"), asyncHandler(content.listCauses));
admin.get("/causes/:id", requireModule("causes"), asyncHandler(content.getCauseById));
admin.post("/causes", requireModule("causes"), asyncHandler(content.saveCause));
admin.put("/causes/:id", requireModule("causes"), asyncHandler(content.saveCause));
admin.delete("/causes/:id", requireModule("causes"), asyncHandler(content.deleteCause));

admin.get("/leads/export", requireModule("leads"), asyncHandler(content.exportLeads));
admin.get("/leads", requireModule("leads"), asyncHandler(content.listLeads));
admin.post("/leads", requireModule("leads"), asyncHandler(content.createAdminLead));
admin.get("/leads/:id", requireModule("leads"), asyncHandler(content.getLead));
admin.patch("/leads/:id", requireModule("leads"), asyncHandler(content.updateLead));
admin.delete("/leads/:id", requireRole("super_admin"), asyncHandler(content.deleteLead));

admin.get("/donations", requireModule("donations"), asyncHandler(content.listDonations));
admin.get("/donations/:id", requireModule("donations"), asyncHandler(content.getDonation));
admin.patch("/donations/:id", requireRole("super_admin"), asyncHandler(payments.updateDonationStatus));

admin.get("/settings", requireModule("settings"), asyncHandler(content.getSettings));
admin.put("/settings", requireModule("settings"), asyncHandler(content.updateSettings));
admin.get("/menus", requireModule("menus"), asyncHandler(menus.listMenus));
admin.get("/menus/:id", requireModule("menus"), asyncHandler(menus.getMenu));
admin.post("/menus", requireModule("menus"), asyncHandler(menus.createMenu));
admin.put("/menus/:id", requireModule("menus"), asyncHandler(menus.updateMenu));
admin.delete("/menus/:id", requireModule("menus"), asyncHandler(menus.deleteMenu));
admin.get("/audit", requireModule("audit"), asyncHandler(content.listAudit));
admin.patch("/profile", asyncHandler(auth.updateProfile));
admin.post("/password", asyncHandler(auth.changePassword));
admin.get("/users", requireModule("team"), asyncHandler(auth.listUsers));
admin.get("/users/:id", requireModule("team"), asyncHandler(auth.getUser));
admin.post("/users", requireModule("team"), asyncHandler(auth.createUser));
admin.patch("/users/:id", requireModule("team"), asyncHandler(auth.updateUser));
admin.delete("/users/:id", requireRole("super_admin"), asyncHandler(auth.deleteUser));

api.use("/admin", admin);
api.post("/donations", limit, asyncHandler(payments.createOrder));
