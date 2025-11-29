import React, { useState } from "react";

export default function CourseForm({ addCourse }) {
  const [courseData, setCourseData] = useState({
    id: "",
    title: "",
    instructor: "",
    department: "",
    days: [],
    start: "",
    end: "",
    capacity: 0,
    labFor: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "days") {
      const updatedDays = checked
        ? [...courseData.days, value]
        : courseData.days.filter((d) => d !== value);
      setCourseData({ ...courseData, days: updatedDays });
    } else if (type === "number") {
      setCourseData({ ...courseData, [name]: Number(value) });
    } else {
      setCourseData({ ...courseData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!courseData.id || !courseData.title || !courseData.instructor || !courseData.department) {
      alert("Please fill all required fields!");
      return;
    }
    addCourse(courseData);
    setCourseData({
      id: "",
      title: "",
      instructor: "",
      department: "",
      days: [],
      start: "",
      end: "",
      capacity: 0,
      labFor: "",
    });
  };

  const dayOptions = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "20px",
        padding: "15px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        boxShadow: "2px 2px 10px rgba(0,0,0,0.05)",
        backgroundColor: "#f7f7f7",
      }}
    >
      <h3 style={{ textAlign: "center", color: "#1a237e" }}>Add New Course</h3>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
        <input
          type="text"
          name="id"
          placeholder="Course ID"
          value={courseData.id}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 0 200px" }}
          required
        />
        <input
          type="text"
          name="title"
          placeholder="Course Title"
          value={courseData.title}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 0 200px" }}
          required
        />
        <input
          type="text"
          name="instructor"
          placeholder="Instructor"
          value={courseData.instructor}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 0 200px" }}
          required
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={courseData.department}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 0 200px" }}
          required
        />
        <input
          type="time"
          name="start"
          placeholder="Start Time"
          value={courseData.start}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <input
          type="time"
          name="end"
          placeholder="End Time"
          value={courseData.end}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <input
          type="number"
          name="capacity"
          placeholder="Capacity"
          value={courseData.capacity}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", width: "100px" }}
        />
        <input
          type="text"
          name="labFor"
          placeholder="Lab for (optional)"
          value={courseData.labFor}
          onChange={handleChange}
          style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 0 200px" }}
        />
      </div>

      <div style={{ marginTop: "10px", textAlign: "center" }}>
        {dayOptions.map((day) => (
          <label key={day} style={{ margin: "0 5px" }}>
            <input
              type="checkbox"
              name="days"
              value={day}
              checked={courseData.days.includes(day)}
              onChange={handleChange}
            />{" "}
            {day}
          </label>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "15px" }}>
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Add Course
        </button>
      </div>
    </form>
  );
}
