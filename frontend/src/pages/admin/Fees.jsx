import { useState, useEffect } from "react";
import axios from "axios";

const Fees = () => {
  const [fees, setFees] = useState([]);

  const [search, setSearch] = useState("");
  const [student, setStudent] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    fetchFees();
  }, []);

  const fetchFees = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/fees"
      );

      setFees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addFee = async () => {
    if (!student || !amount) {
      alert("Fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/fees",
        {
          student,
          amount,
          status,
        }
      );

      setStudent("");
      setAmount("");
      setStatus("Pending");

      fetchFees();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteFee = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/fees/${id}`
      );

      fetchFees();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredFees = fees.filter((fee) =>
    fee.student
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Fees Management</h2>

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
        }}
      >
        <input
          type="text"
          placeholder="Student Name"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={inputStyle}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          <option>Paid</option>
          <option>Pending</option>
        </select>

        <button
          onClick={addFee}
          style={buttonStyle}
        >
          Add Fee
        </button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredFees.map((fee) => (
            <tr key={fee._id}>
              <td>{fee._id.slice(-6)}</td>
              <td>{fee.student}</td>
              <td>₹{fee.amount}</td>
              <td>{fee.status}</td>

              <td>
                <button
                  onClick={() =>
                    deleteFee(fee._id)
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

export default Fees;