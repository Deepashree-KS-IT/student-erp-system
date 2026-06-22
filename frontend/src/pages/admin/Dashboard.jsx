import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../components/Sidebar";
import DashboardCharts from "../../components/DashboardCharts";

import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBullhorn,
  FaFileAlt,
} from "react-icons/fa";

function Dashboard() {
  const [students, setStudents] = useState(0);
  const [faculty, setFaculty] = useState(0);
  const [notices, setNotices] = useState(0);
  const [exams, setExams] = useState(0);

  useEffect(() => {
    fetchCounts();
  }, []);

  const fetchCounts = async () => {
    try {
      const studentRes = await axios.get(
        "http://localhost:5000/api/students"
      );

      const facultyRes = await axios.get(
        "http://localhost:5000/api/faculty"
      );

      const noticeRes = await axios.get(
        "http://localhost:5000/api/notices"
      );

      const examRes = await axios.get(
        "http://localhost:5000/api/exams"
      );

      setStudents(studentRes.data.length);
      setFaculty(facultyRes.data.length);
      setNotices(noticeRes.data.length);
      setExams(examRes.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  const cardStyle = {
    background: "white",
    borderRadius: "15px",
    width: "250px",
    padding: "30px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          background: "#f1f5f9",
          padding: "30px",
        }}
      >
        <h1>Dashboard</h1>

        {/* Dashboard Cards */}
        <div
          style={{
            display: "flex",
            gap: "30px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          <div style={cardStyle}>
            <FaUserGraduate
              size={45}
              color="#2563eb"
            />
            <h1>{students}</h1>
            <h3>Students</h3>
          </div>

          <div style={cardStyle}>
            <FaChalkboardTeacher
              size={45}
              color="#16a34a"
            />
            <h1>{faculty}</h1>
            <h3>Faculty</h3>
          </div>

          <div style={cardStyle}>
            <FaBullhorn
              size={45}
              color="#ea580c"
            />
            <h1>{notices}</h1>
            <h3>Notices</h3>
          </div>

          <div style={cardStyle}>
            <FaFileAlt
              size={45}
              color="#9333ea"
            />
            <h1>{exams}</h1>
            <h3>Exams</h3>
          </div>
        </div>

        {/* Charts */}
        <DashboardCharts />

        {/* Recent Students */}
        <div
          style={{
            background: "white",
            marginTop: "30px",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Recent Students</h2>

          <table
            width="100%"
            style={{
              marginTop: "20px",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Year</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Deepashree KS</td>
                <td>IT</td>
                <td>2027</td>
              </tr>

              <tr>
                <td>Rahul</td>
                <td>CSE</td>
                <td>2026</td>
              </tr>

              <tr>
                <td>Priya</td>
                <td>AIDS</td>
                <td>2025</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Recent Notices */}
        <div
          style={{
            background: "white",
            marginTop: "30px",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Latest Notices</h2>

          <ul>
            <li>📢 Semester Exam starts on 25 June</li>
            <li>📢 Fee Payment deadline: 1 July</li>
            <li>📢 College Holiday on Friday</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;