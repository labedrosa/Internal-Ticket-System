const router = require("express").Router();
const { requireAuth } = require("../middleware/auth");
const ctrl = require("../controllers/departmentController");

router.get("/", requireAuth(["EMPLOYEE", "AGENT", "ADMIN"]), ctrl.listDepartments);
router.post("/", requireAuth(["ADMIN"]), ctrl.createDepartment);

module.exports = router;
