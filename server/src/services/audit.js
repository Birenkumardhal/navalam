import { AuditLog } from "../models/index.js";

export async function recordAudit(req, action, entity, entityId, summary) {
  await AuditLog.create({
    actorEmail: req.user?.email || "",
    action,
    entity,
    entityId: entityId ? String(entityId) : "",
    summary: String(summary || "").slice(0, 240),
  });
}
