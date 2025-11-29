import React from "react";
import { UserCheck } from "lucide-react";

export default function CourseList({
  courses,
  registeredIds,
  onRegister,
  onUnregister,
  selectedTeachers,
  selectTeacher,
}) {
  // Group courses by pair
  const pairMap = {};
  courses.forEach((course) => {
    if (!pairMap[course.pair]) pairMap[course.pair] = [];
    pairMap[course.pair].push(course);
  });

  const pairs = Object.keys(pairMap)
    .sort((a, b) => a - b)
    .map((pairId) => pairMap[pairId]);

  // Styles
  const card = {
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    marginBottom: 20,
  };
  const courseBox = (isRegistered) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    padding: "12px 16px",
    borderRadius: 8,
    backgroundColor: isRegistered ? "#e3f2fd" : "#f9f9f9",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  });
  const button = (bgColor, disabled = false) => ({
    padding: "8px 14px",
    background: bgColor,
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: disabled ? "not-allowed" : "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  });
  const selectStyle = {
    padding: "6px 8px",
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 14,
  };

  return (
    <div style={{ maxWidth: 900, margin: "auto", marginTop: 20 }}>
      {pairs.map((pairCourses) => {
        const lectures = pairCourses.filter((c) => !c.id.endsWith("L"));
        if (lectures.length === 0) return null;

        const isPairSelected = lectures.some((c) => registeredIds.includes(c.id));

        return (
          <div key={pairCourses[0].pair} style={card}>
            {lectures.map((course) => {
              const isRegistered = registeredIds.includes(course.id);
              const disableButton = !isRegistered && isPairSelected;

              return (
                <div key={course.id} style={courseBox(isRegistered)}>
                  <div>
                    <strong>{course.name}</strong>{" "}
                    ({(course.days || []).join(", ")}, {course.start} - {course.end})
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {/* Teacher Dropdown */}
                    <select
                      value={selectedTeachers[course.id] || ""}
                      onChange={(e) => selectTeacher(course.id, e.target.value)}
                      disabled={!isRegistered}
                      style={selectStyle}
                    >
                      <option value="">Select Teacher</option>
                      {(course.teachers || []).map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>

                    {/* Register / Unregister Button */}
                    {isRegistered ? (
                      <button
                        onClick={() => onUnregister(course)}
                        style={button("#e53935")}
                      >
                        Unregister
                      </button>
                    ) : (
                      <button
                        onClick={() => onRegister(course)}
                        disabled={disableButton}
                        style={button(disableButton ? "#ccc" : "linear-gradient(45deg,#2e7d32,#81c784)", disableButton)}
                      >
                        Register
                      </button>
                    )}

                    {/* Optional: View Details / Info Icon */}
                    <UserCheck size={18} color="#1976d2" />
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
