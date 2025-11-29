import React from "react";
import { BookOpen } from "lucide-react"; // optional icon for style

export default function Overview({ courses, registeredIds, selectedTeachers }) {
  const registeredCourses = courses.filter(
    (c) => registeredIds.includes(c.id) && !c.id.endsWith("L")
  );

  if (registeredCourses.length === 0) return null;

  const cardStyle = {
    marginTop: 30,
    maxWidth: 900,
    marginLeft: "auto",
    marginRight: "auto",
    padding: 25,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    transition: "0.3s",
  };

  const titleStyle = {
    textAlign: "center",
    color: "#1976d2",
    fontWeight: "bold",
    fontSize: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 15,
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 14,
  };

  const headerCell = {
    borderBottom: "2px solid #ccc",
    padding: 12,
    fontWeight: "bold",
    color: "#0d47a1",
    textAlign: "left",
    background: "#e3f2fd",
  };

  const cell = {
    borderBottom: "1px solid #ccc",
    padding: 10,
  };

  const rowStyle = {
    transition: "0.3s",
  };

  const rowHover = {
    backgroundColor: "#f1f8ff",
  };

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>
        <BookOpen size={20} color="#1565c0" /> Selected Courses Overview
      </div>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headerCell}>Course</th>
            <th style={headerCell}>Days</th>
            <th style={headerCell}>Time</th>
            <th style={headerCell}>Teacher</th>
          </tr>
        </thead>
        <tbody>
          {registeredCourses.map((c) => (
            <tr
              key={c.id}
              style={rowStyle}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f1f8ff")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <td style={cell}>{c.name}</td>
              <td style={cell}>{(c.days || []).join(", ")}</td>
              <td style={cell}>{c.start} - {c.end}</td>
              <td style={cell}>{selectedTeachers[c.id] || "Not Selected"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}