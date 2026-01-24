const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    action: {
      type: String,
      required: true, // LOGIN, CREATE_TICKET, UPDATE_STATUS, COMMENT_ADDED...
    },

    resourceType: {
      type: String,
      required: true, // Ticket, Comment, Department, Auth
    },

    resourceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    endpoint: {
      type: String,
    },

    method: {
      type: String, // GET, POST, PATCH
    },

    ip: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);
