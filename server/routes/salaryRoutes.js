const express = require("express");
const router = express.Router();
const controller = require("../controllers/salaryController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.createSalary);
router.get("/", auth, controller.getSalaries);

// REPORT
router.get("/report", auth, controller.getTotalPayroll);

module.exports = router;