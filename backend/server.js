const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

// Connect Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ================= ROUTES =================

// Auth
const authRoutes = require("./routes/authRoutes");

// Students
const studentRoutes = require("./routes/studentRoutes");

// Faculty
const facultyRoutes = require("./routes/facultyRoutes");

// Courses
const courseRoutes = require("./routes/courseRoutes");

// Attendance
const attendanceRoutes = require("./routes/attendanceRoutes");

// Fees
const feeRoutes = require("./routes/feeRoutes");

// Exams
const examRoutes = require("./routes/examRoutes");

// Results
const resultRoutes = require("./routes/resultRoutes");

// Notices
const noticeRoutes = require("./routes/noticeRoutes");

// Route Middleware
app.use("/api/auth", authRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/faculty", facultyRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/attendance", attendanceRoutes);

app.use("/api/fees", feeRoutes);

app.use("/api/exams", examRoutes);

app.use("/api/results", resultRoutes);

app.use("/api/notices", noticeRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Student ERP Backend Running...");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});