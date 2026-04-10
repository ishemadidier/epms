const express = require("express");
const router = express.Router();
const controller = require("../controllers/attendanceController");
const auth = require("../middleware/auth");

router.post("/", auth, controller.markAttendance);
router.get("/", auth, controller.getAttendance);

// REPORT
router.get("/report", auth, controller.getAttendanceReport);

module.exports = router;
