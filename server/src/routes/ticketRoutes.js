const router = require("express").Router();
const { requireAuth } = require("../middleware/auth");
const ctrl = require("../controllers/ticketController");

// create ticket + my tickets
router.post("/", requireAuth(["EMPLOYEE", "AGENT", "ADMIN"]), ctrl.createTicket);
router.get("/me", requireAuth(["EMPLOYEE", "AGENT", "ADMIN"]), ctrl.getMyTickets);
router.post("/:id/comments", requireAuth(["EMPLOYEE","AGENT","ADMIN"]), ctrl.addComment);

// details
router.get("/:id", requireAuth(["EMPLOYEE", "AGENT", "ADMIN"]), ctrl.getTicketWithComments);

// agent/admin actions
router.patch("/:id/status", requireAuth(["AGENT", "ADMIN"]), ctrl.updateStatus);
router.patch("/:id/assign", requireAuth(["AGENT", "ADMIN"]), ctrl.assignTicket);

module.exports = router;
