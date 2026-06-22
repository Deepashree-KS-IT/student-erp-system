import { useState } from "react";

const Exams = () => {
  const [exams, setExams] = useState([
    {
      id: 1,
      subject: "DBMS",
      date: "2026-06-20",
      marks: 100,
    },
    {
      id: 2,
      subject: "Python",
      date: "2026-06-25",
      marks: 100,
    },
  ]);

  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [marks, setMarks] = useState("");

  const addExam = () => {
    if (!subject || !date || !marks) return;

    setExams([
      ...exams,
      {
        id: Date.now(),
        subject,
        date,
        marks,
      },
    ]);

    setSubject("");
    setDate("");
    setMarks("");
  };

  const deleteExam = (id) => {
    setExams(exams.filter((exam) => exam.id !== id));
  };

  const filteredExams = exams.filter((exam) =>
    exam.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Exams Management</h2>

      <input
        type="text"
        placeholder="Search Subject..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={inputStyle}
      />

      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={inputStyle}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          style={inputStyle}
        />

        <button onClick={addExam} style={buttonStyle}>
          Add Exam
        </button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Marks</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredExams.map((exam) => (
            <tr key={exam.id}>
              <td>{exam.id}</td>
              <td>{exam.subject}</td>
              <td>{exam.date}</td>
              <td>{exam.marks}</td>
              <td>
                <button
                  onClick={() => deleteExam(exam.id)}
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
};

const inputStyle = {
  padding: "12px",
  width: "250px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
};

const deleteStyle = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "5px",
};

const tableStyle = {
  width: "100%",
  marginTop: "30px",
  borderCollapse: "collapse",
};

export default Exams;