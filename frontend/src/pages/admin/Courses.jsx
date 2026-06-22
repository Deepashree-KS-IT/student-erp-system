import { useState, useEffect } from "react";
import axios from "axios";

function Courses() {
  const [courses, setCourses] = useState([]);

  const [courseName, setCourseName] = useState("");
  const [code, setCode] = useState("");
  const [credits, setCredits] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/courses"
      );

      setCourses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addCourse = async () => {
    if (!courseName || !code || !credits) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/courses",
        {
          courseName,
          code,
          credits,
        }
      );

      setCourseName("");
      setCode("");
      setCredits("");

      fetchCourses();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCourse = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/courses/${id}`
      );

      fetchCourses();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredCourses = courses.filter((course) =>
    course.courseName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Course Management</h2>

      <input
        type="text"
        placeholder="Search Course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchStyle}
      />

      <div style={formStyle}>
        <input
          type="text"
          placeholder="Course Name"
          value={courseName}
          onChange={(e) =>
            setCourseName(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Course Code"
          value={code}
          onChange={(e) =>
            setCode(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Credits"
          value={credits}
          onChange={(e) =>
            setCredits(e.target.value)
          }
          style={inputStyle}
        />

        <button
          onClick={addCourse}
          style={addBtn}
        >
          Add Course
        </button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Course Name</th>
            <th style={thStyle}>Code</th>
            <th style={thStyle}>Credits</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredCourses.map((course) => (
            <tr key={course._id}>
              <td style={tdStyle}>
                {course.courseName}
              </td>

              <td style={tdStyle}>
                {course.code}
              </td>

              <td style={tdStyle}>
                {course.credits}
              </td>

              <td style={tdStyle}>
                <button
                  onClick={() =>
                    deleteCourse(course._id)
                  }
                  style={deleteBtn}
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

const searchStyle = {
  padding: "10px",
  width: "300px",
  marginBottom: "20px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const formStyle = {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
  flexWrap: "wrap",
};

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const addBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "5px",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const thStyle = {
  textAlign: "left",
  borderBottom: "1px solid #ddd",
  padding: "12px",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #eee",
};

export default Courses;