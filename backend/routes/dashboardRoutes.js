const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const Course = require("../models/Course");
const Attendance = require("../models/Attendance");
const Fee = require("../models/Fee");

router.get("/", async (req, res) => {
  try {
    const students = await Student.countDocuments();
    const faculty = await Faculty.countDocuments();
    const courses = await Course.countDocuments();
    const fees = await Fee.countDocuments();

    const attendanceData = await Attendance.find();

    let avgAttendance = 0;

    if (attendanceData.length > 0) {
      avgAttendance =
        attendanceData.reduce(
          (sum, item) => sum + item.percentage,
          0
        ) / attendanceData.length;
    }

    res.json({
      students,
      faculty,
      courses,
      fees,
      avgAttendance: avgAttendance.toFixed(1),
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;