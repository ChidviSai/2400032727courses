import React from "react";
import { BookOpen } from "lucide-react"; // optional icon for style

export default function ScheduleView({ courses, registeredIds, onUnregister }) {
  const selectedCourses = courses.filter(
    (c) => registeredIds.includes(c.id) && !c.id.endsWith("L")
  );

  if (selectedCourses.length === 0) return null;

  const cardStyle = {
    marginBottom: 30,
    maxWidth: 900,
    margin: "auto",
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
    marginBottom: 20,
  };

  const courseItemStyle = {
    padding: "12px 16px",
    backgroundColor: "#e3f2fd",
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    gap: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    fontWeight: 600,
    color: "#0d47a1",
    transition: "0.2s",
  };

  const buttonStyle = {
    background: "#e53935",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    padding: "4px 8px",
    fontWeight: "bold",
    transition: "0.2s",
  };

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>
        <BookOpen size={20} color="#1565c0" /> Selected Courses
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
        {selectedCourses.map((c) => (
          <div
            key={c.id}
            style={courseItemStyle}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#bbdefb")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
          >
            <span>{c.name}</span>
            <button onClick={() => onUnregister(c)} style={buttonStyle}>
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}