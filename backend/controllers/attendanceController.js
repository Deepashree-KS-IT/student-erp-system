const Attendance = require("../models/Attendance");

// GET ALL ATTENDANCE
const getAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find();

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD ATTENDANCE
const addAttendance = async (req, res) => {
  try {
    const attendance =
      await Attendance.create(req.body);

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE ATTENDANCE
const deleteAttendance = async (
  req,
  res
) => {
  try {
    await Attendance.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Attendance Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAttendance,
  addAttendance,
  deleteAttendance,
};