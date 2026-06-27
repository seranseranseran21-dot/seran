import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [search, setSearch] = useState("");

  // Empty table initially
  const [leaves, setLeaves] = useState([]);

  const addLeave = () => {
    if (name.trim() === "" || reason.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const newLeave = {
      id: Date.now(),
      name: name.trim(),
      reason: reason.trim(),
      status: "Pending",
    };

    setLeaves([...leaves, newLeave]);
    setName("");
    setReason("");
  };

  const approveLeave = (id) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status: "Approved" } : leave
      )
    );
  };

  const rejectLeave = (id) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status: "Rejected" } : leave
      )
    );
  };

  const deleteLeave = (id) => {
    setLeaves(leaves.filter((leave) => leave.id !== id));
  };

  const filteredLeaves = leaves.filter((leave) =>
    leave.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>HR Employee Leave Management Tool</h1>

      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Leave Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addLeave}>Apply Leave</button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeaves.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No Leave Records Found
              </td>
            </tr>
          ) : (
            filteredLeaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.name}</td>
                <td>{leave.reason}</td>
                <td>{leave.status}</td>
                <td>
                  <button onClick={() => approveLeave(leave.id)}>
                    Approve
                  </button>

                  <button
                    onClick={() => rejectLeave(leave.id)}
                    style={{ marginLeft: "8px" }}
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => deleteLeave(leave.id)}
                    style={{ marginLeft: "8px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;