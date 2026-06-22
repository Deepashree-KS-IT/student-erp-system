import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/Layout";

function Notices() {
  const [notices, setNotices] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/notices"
      );

      setNotices(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addNotice = async () => {
    if (!title || !description || !date) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/notices",
        {
          title,
          description,
          date,
        }
      );

      setTitle("");
      setDescription("");
      setDate("");

      fetchNotices();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteNotice = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/notices/${id}`
      );

      fetchNotices();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
      <div>
        <h2>Notice Board</h2>

        <div style={formStyle}>
          <input
            type="text"
            placeholder="Notice Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            style={inputStyle}
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
            style={inputStyle}
          />

          <button
            onClick={addNotice}
            style={addBtn}
          >
            Add Notice
          </button>
        </div>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Title</th>
              <th style={thStyle}>
                Description
              </th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {notices.map((notice) => (
              <tr key={notice._id}>
                <td style={tdStyle}>
                  {notice.title}
                </td>

                <td style={tdStyle}>
                  {notice.description}
                </td>

                <td style={tdStyle}>
                  {notice.date}
                </td>

                <td style={tdStyle}>
                  <button
                    onClick={() =>
                      deleteNotice(
                        notice._id
                      )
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
    </Layout>
  );
}

const formStyle = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const inputStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "6px",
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

export default Notices;