const express = require("express");
const router = express.Router();
const controller = require("../controllers/employeeController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.createEmployee);
router.get("/", auth, controller.getEmployees);
router.put("/:id", auth, controller.updateEmployee);
router.delete("/:id", auth, controller.deleteEmployee);

module.exports = router;