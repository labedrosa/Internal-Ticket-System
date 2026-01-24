const { logAudit } = require("../utils/auditLog");

function auditMiFddleware(action, resourceType) {
  return async (req, res, next) => {
    res.on("finish", async () => {
      if (res.statusCode < 400) {
        await logAudit({
          action,
          resourceType,
          resourceId: req.params.id || null,
          user: req.user?._id || null,
          req,
        });
      }
    });
    next();
  };
}

module.exports = auditMiddleware;
