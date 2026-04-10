const Attendance = require("../models/Attendance");

// MARK ATTENDANCE
exports.markAttendance = async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
exports.getAttendance = async (req, res) => {
  try {
    const data = await Attendance.find().populate("employee");
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📊 ATTENDANCE REPORT
exports.getAttendanceReport = async (req, res) => {
  try {
    const records = await Attendance.find();

    const present = records.filter(r => r.status === "Present").length;
    const absent = records.filter(r => r.status === "Absent").length;

    res.json({
      total: records.length,
      present,
      absent
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};