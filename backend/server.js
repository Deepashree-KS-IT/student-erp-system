import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import studentRoutes from "./routes/studentRoutes.js";
import facultyRoutes from "./routes/facultyRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import feeRoutes from "./routes/feeRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import resultRoutes from "./routes/resultRoutes.js";
import noticeRoutes from "./routes/noticeRoutes.js";
import authRoutes from "./routes/authRoutes.js";

import Student from "./models/Student.js";
import Faculty from "./models/Faculty.js";
import Course from "./models/Course.js";
import Attendance from "./models/Attendance.js";
import Fee from "./models/Fee.js";
import Result from "./models/Result.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log(error);
  });

app.use("/api/auth", authRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/faculty", facultyRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/attendance", attendanceRoutes);

app.use("/api/fees", feeRoutes);

app.use("/api/exams", examRoutes);

app.use("/api/results", resultRoutes);

app.use("/api/notices", noticeRoutes);

app.get("/api/dashboard", async (req, res) => {
  try {
    const students =
      await Student.countDocuments();

    const faculty =
      await Faculty.countDocuments();

    const courses =
      await Course.countDocuments();

    const fees =
      await Fee.countDocuments();

    const results =
      await Result.countDocuments();

    const attendance =
      await Attendance.find();

    let avgAttendance = 0;

    if (attendance.length > 0) {
      const total =
        attendance.reduce(
          (sum, item) =>
            sum + item.percentage,
          0
        );

      avgAttendance = (
        total / attendance.length
      ).toFixed(1);
    }

    res.json({
      students,
      faculty,
      courses,
      fees,
      results,
      avgAttendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/", (req, res) => {
  res.send(
    "Student ERP Backend Running"
  );
});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});