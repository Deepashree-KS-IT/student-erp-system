import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        background: "#001845",
        color: "white",
        padding: "20px",
      }}
    >
      <h1>ERP System</h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>

        <Link to="/students" style={linkStyle}>
          Students
        </Link>

        <Link to="/faculty" style={linkStyle}>
          Faculty
        </Link>

        <Link to="/attendance" style={linkStyle}>
          Attendance
        </Link>

        <Link to="/courses" style={linkStyle}>
          Courses
        </Link>

        <Link to="/exams" style={linkStyle}>
          Exams
        </Link>

        <Link to="/fees" style={linkStyle}>
          Fees
        </Link>
      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "20px",
};

export default Sidebar;