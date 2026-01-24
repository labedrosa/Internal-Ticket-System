const AuditLog = require("../models/AuditLog");

/**
 * Create audit log entry
 */
async function logAudit({
  action,
  resourceType,
  resourceId = null,
  user = null,
  req = null,
}) {
  try {
    await AuditLog.create({
      action,
      resourceType,
      resourceId,
      user,
      endpoint: req?.originalUrl,
      method: req?.method,
      ip: req?.ip,
    });
  } catch (err) {
    console.error("Audit log failed:", err.message);
  }
}

module.exports = { logAudit };
