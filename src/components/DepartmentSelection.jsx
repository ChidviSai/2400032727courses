import React from "react";
import { Layers } from "lucide-react"; // optional icon for style

export default function DepartmentSelection({ selectedDept, setSelectedDept }) {
  const departments = ["CSE", "ECE", "ME", "CE"];

  const cardStyle = {
    textAlign: "center",
    marginBottom: 20,
    padding: 25,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    maxWidth: 400,
    margin: "auto",
    transition: "0.3s",
  };

  const titleStyle = {
    color: "#1976d2",
    marginBottom: 15,
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontSize: 18,
  };

  const selectStyle = {
    padding: "12px 14px",
    fontSize: 16,
    borderRadius: 8,
    border: "1px solid #ccc",
    outline: "none",
    width: "100%",
    transition: "0.3s",
  };

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>
        <Layers size={20} color="#1565c0" /> Select Department
      </div>
      <select
        value={selectedDept}
        onChange={(e) => setSelectedDept(e.target.value)}
        style={selectStyle}
      >
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
    </div>
  );
}
