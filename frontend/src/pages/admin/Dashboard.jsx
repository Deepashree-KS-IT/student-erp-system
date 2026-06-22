import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaClipboardCheck,
  FaMoneyBill,
  FaFileAlt,
} from "react-icons/fa";

import Layout from "../../components/Layout";
import DashboardCharts from "../../components/DashboardCharts";

function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    faculty: 0,
    courses: 0,
    fees: 0,
    results: 0,
    avgAttendance: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dashboard"
      );

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <div>
        <h1
          style={{
            fontSize: "48px",
            fontWeight: "bold",
            marginBottom: "30px",
          }}
        >
          Admin Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* Students */}
          <div style={cardStyle}>
            <FaUserGraduate size={45} />
            <h3>Students</h3>
            <h1>{stats.students}</h1>
          </div>

          {/* Faculty */}
          <div style={cardStyle}>
            <FaChalkboardTeacher size={45} />
            <h3>Faculty</h3>
            <h1>{stats.faculty}</h1>
          </div>

          {/* Courses */}
          <div style={cardStyle}>
            <FaBook size={45} />
            <h3>Courses</h3>
            <h1>{stats.courses}</h1>
          </div>

          {/* Attendance */}
          <div style={cardStyle}>
            <FaClipboardCheck size={45} />
            <h3>Attendance</h3>
            <h1>{stats.avgAttendance}%</h1>
          </div>

          {/* Fees */}
          <div style={cardStyle}>
            <FaMoneyBill size={45} />
            <h3>Fee Records</h3>
            <h1>{stats.fees}</h1>
          </div>

          {/* Results */}
          <div style={cardStyle}>
            <FaFileAlt size={45} />
            <h3>Results</h3>
            <h1>{stats.results}</h1>
          </div>
        </div>

        {/* Charts Section */}
        <DashboardCharts />
      </div>
    </Layout>
  );
}

const cardStyle = {
  background: "white",
  width: "240px",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
};

export default Dashboard;