import {
  FaHome,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaClipboardCheck,
  FaMoneyBill,
  FaFileAlt,
  FaBullhorn,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "25px",
        position: "sticky",
        top: 0,
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        🎓 Student ERP
      </h1>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <Link style={linkStyle} to="/dashboard">
          <FaHome />
          Dashboard
        </Link>

        <Link style={linkStyle} to="/students">
          <FaUserGraduate />
          Students
        </Link>

        <Link style={linkStyle} to="/faculty">
          <FaChalkboardTeacher />
          Faculty
        </Link>

        <Link style={linkStyle} to="/courses">
          <FaBook />
          Courses
        </Link>

        <Link style={linkStyle} to="/attendance">
          <FaClipboardCheck />
          Attendance
        </Link>

        <Link style={linkStyle} to="/fees">
          <FaMoneyBill />
          Fees
        </Link>

        <Link style={linkStyle} to="/exams">
          <FaFileAlt />
          Exams
        </Link>

        <Link style={linkStyle} to="/results">
          <FaFileAlt />
          Results
        </Link>

        <Link style={linkStyle} to="/notices">
          <FaBullhorn />
          Notices
        </Link>

        <button
          onClick={logout}
          style={logoutStyle}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </nav>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  gap: "15px",
  padding: "15px",
  borderRadius: "10px",
  background: "#1e293b",
  fontSize: "16px",
};

const logoutStyle = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "15px",
  borderRadius: "10px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "15px",
  marginTop: "20px",
  fontSize: "16px",
};

export default Sidebar;