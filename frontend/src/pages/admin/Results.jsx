import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/Layout";

function Results() {
  const [results, setResults] = useState([]);

  const [studentName, setStudentName] =
    useState("");

  const [subject, setSubject] =
    useState("");

  const [marksObtained, setMarksObtained] =
    useState("");

  const [totalMarks, setTotalMarks] =
    useState("");

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/results"
      );

      setResults(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addResult = async () => {
    if (
      !studentName ||
      !subject ||
      !marksObtained ||
      !totalMarks
    ) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/results",
        {
          studentName,
          subject,
          marksObtained,
          totalMarks,
        }
      );

      setStudentName("");
      setSubject("");
      setMarksObtained("");
      setTotalMarks("");

      fetchResults();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteResult = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/results/${id}`
      );

      fetchResults();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredResults =
    results.filter((result) =>
      result.studentName
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <Layout>
      <div>
        <h2>Results Management</h2>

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
            placeholder="Marks Obtained"
            value={marksObtained}
            onChange={(e) =>
              setMarksObtained(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Total Marks"
            value={totalMarks}
            onChange={(e) =>
              setTotalMarks(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <button
            onClick={addResult}
            style={addBtn}
          >
            Add Result
          </button>
        </div>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>
                Student
              </th>

              <th style={thStyle}>
                Subject
              </th>

              <th style={thStyle}>
                Marks
              </th>

              <th style={thStyle}>
                Total
              </th>

              <th style={thStyle}>
                Grade
              </th>

              <th style={thStyle}>
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredResults.map(
              (result) => (
                <tr key={result._id}>
                  <td style={tdStyle}>
                    {
                      result.studentName
                    }
                  </td>

                  <td style={tdStyle}>
                    {result.subject}
                  </td>

                  <td style={tdStyle}>
                    {
                      result.marksObtained
                    }
                  </td>

                  <td style={tdStyle}>
                    {
                      result.totalMarks
                    }
                  </td>

                  <td style={tdStyle}>
                    {result.grade}
                  </td>

                  <td style={tdStyle}>
                    <button
                      onClick={() =>
                        deleteResult(
                          result._id
                        )
                      }
                      style={deleteBtn}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </Layout>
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
  flexWrap: "wrap",
  marginBottom: "20px",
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
  background: "white",
};

const thStyle = {
  padding: "12px",
  borderBottom: "1px solid #ddd",
  textAlign: "left",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #eee",
};

export default Results;