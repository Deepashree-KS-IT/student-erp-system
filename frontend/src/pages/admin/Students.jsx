import { useEffect, useState } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/students"
      );

      setStudents(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addStudent = async () => {
    if (!name || !department || !year) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/students",
        {
          name,
          department,
          year,
        }
      );

      clearForm();
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const updateStudent = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/students/${editingId}`,
        {
          name,
          department,
          year,
        }
      );

      clearForm();
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/students/${id}`
      );

      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const editStudent = (student) => {
    setEditingId(student._id);

    setName(student.name);
    setDepartment(student.department);
    setYear(student.year);
  };

  const clearForm = () => {
    setName("");
    setDepartment("");
    setYear("");
    setEditingId(null);
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Students Management</h2>

      <input
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={searchStyle}
      />

      <div style={formStyle}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) =>
            setDepartment(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) =>
            setYear(e.target.value)
          }
          style={inputStyle}
        />

        {editingId ? (
          <>
            <button
              onClick={updateStudent}
              style={updateBtn}
            >
              Update Student
            </button>

            <button
              onClick={clearForm}
              style={cancelBtn}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={addStudent}
            style={addBtn}
          >
            Add Student
          </button>
        )}
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Department</th>
            <th style={thStyle}>Year</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student._id}>
              <td style={tdStyle}>
                {student.name}
              </td>

              <td style={tdStyle}>
                {student.department}
              </td>

              <td style={tdStyle}>
                {student.year}
              </td>

              <td style={tdStyle}>
                <button
                  onClick={() =>
                    editStudent(student)
                  }
                  style={editBtn}
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteStudent(student._id)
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

const updateBtn = {
  background: "green",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer",
};

const cancelBtn = {
  background: "gray",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer",
};

const editBtn = {
  background: "orange",
  color: "white",
  border: "none",
  padding: "8px 12px",
  borderRadius: "5px",
  cursor: "pointer",
  marginRight: "10px",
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
  background: "white",
};

const thStyle = {
  borderBottom: "1px solid #ddd",
  textAlign: "left",
  padding: "12px",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #eee",
};

export default Students;