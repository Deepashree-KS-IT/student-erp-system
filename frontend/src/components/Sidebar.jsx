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
        width: "250px",
        minHeight: "100vh",
        background: "#1e293b",
        color: "white",
        padding: "20px",
      }}
    >
      <h2
        style={{
          marginBottom: "30px",
          textAlign: "center",
        }}
      >
        Student ERP
      </h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <Link style={linkStyle} to="/dashboard">
          <FaHome /> Dashboard
        </Link>

        <Link style={linkStyle} to="/students">
          <FaUserGraduate /> Students
        </Link>

        <Link style={linkStyle} to="/faculty">
          <FaChalkboardTeacher /> Faculty
        </Link>

        <Link style={linkStyle} to="/courses">
          <FaBook /> Courses
        </Link>

        <Link style={linkStyle} to="/attendance">
          <FaClipboardCheck /> Attendance
        </Link>

        <Link style={linkStyle} to="/fees">
          <FaMoneyBill /> Fees
        </Link>

        <Link style={linkStyle} to="/exams">
          <FaFileAlt /> Exams
        </Link>

        <Link style={linkStyle} to="/results">
          <FaFileAlt /> Results
        </Link>

        <Link style={linkStyle} to="/notices">
          <FaBullhorn /> Notices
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
  gap: "10px",
  padding: "10px",
  borderRadius: "6px",
};

const logoutStyle = {
  background: "red",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "6px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "20px",
};

export default Sidebar;