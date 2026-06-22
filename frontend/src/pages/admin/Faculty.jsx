import { useState, useEffect } from "react";
import axios from "axios";

function Faculty() {
  const [faculty, setFaculty] = useState([]);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/faculty"
      );

      setFaculty(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addFaculty = async () => {
    if (!name || !department || !designation) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/faculty",
        {
          name,
          department,
          designation,
        }
      );

      setName("");
      setDepartment("");
      setDesignation("");

      fetchFaculty();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteFaculty = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/faculty/${id}`
      );

      fetchFaculty();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredFaculty = faculty.filter((f) =>
    f.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Faculty Management</h2>

      <input
        type="text"
        placeholder="Search Faculty..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchStyle}
      />

      <div style={formStyle}>
        <input
          type="text"
          placeholder="Faculty Name"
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
          type="text"
          placeholder="Designation"
          value={designation}
          onChange={(e) =>
            setDesignation(e.target.value)
          }
          style={inputStyle}
        />

        <button
          onClick={addFaculty}
          style={addBtn}
        >
          Add Faculty
        </button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Department</th>
            <th style={thStyle}>Designation</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredFaculty.map((f) => (
            <tr key={f._id}>
              <td style={tdStyle}>{f.name}</td>
              <td style={tdStyle}>
                {f.department}
              </td>
              <td style={tdStyle}>
                {f.designation}
              </td>

              <td style={tdStyle}>
                <button
                  onClick={() =>
                    deleteFaculty(f._id)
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

export default Faculty;