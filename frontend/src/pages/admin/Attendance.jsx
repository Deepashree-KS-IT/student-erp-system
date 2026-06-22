import { useState, useEffect } from "react";
import axios from "axios";

function Attendance() {
  const [attendance, setAttendance] = useState([]);

  const [studentName, setStudentName] = useState("");
  const [subject, setSubject] = useState("");
  const [percentage, setPercentage] = useState("");

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/attendance"
      );

      setAttendance(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addAttendance = async () => {
    if (!studentName || !subject || !percentage) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/attendance",
        {
          studentName,
          subject,
          percentage,
        }
      );

      setStudentName("");
      setSubject("");
      setPercentage("");

      fetchAttendance();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteAttendance = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/attendance/${id}`
      );

      fetchAttendance();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredAttendance = attendance.filter(
    (item) =>
      item.studentName
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Attendance Management</h2>

      <input
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={inputStyle}
      />

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) =>
            setStudentName(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Attendance %"
          value={percentage}
          onChange={(e) =>
            setPercentage(e.target.value)
          }
          style={inputStyle}
        />

        <button
          onClick={addAttendance}
          style={buttonStyle}
        >
          Add Attendance
        </button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Subject</th>
            <th>Attendance %</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredAttendance.map((item) => (
            <tr key={item._id}>
              <td>{item._id.slice(-5)}</td>
              <td>{item.studentName}</td>
              <td>{item.subject}</td>
              <td>{item.percentage}</td>

              <td>
                <button
                  onClick={() =>
                    deleteAttendance(item._id)
                  }
                  style={deleteStyle}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  width: "250px",
};

const buttonStyle = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
};

const deleteStyle = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "5px",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  marginTop: "30px",
  borderCollapse: "collapse",
};

export default Attendance;