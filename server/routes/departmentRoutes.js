const express = require("express");
const router = express.Router();
const controller = require("../controllers/departmentController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.createDepartment);
router.get("/", auth, controller.getDepartments);
router.delete("/:id", auth, controller.deleteDepartment);

module.exports = router;