import React, { useState, useEffect } from "react";
import { Search, Plus, Edit, Trash2, Users, LogOut, UserCheck } from "lucide-react";

export default function AdminPanel({
  adminName,
  courses,
  studentRegistrations,
  addCourse,
  updateCourse,
  removeCourse,
  removeStudentRegistrations,
  onLogout,
  onImpersonateStudent,
}) {
  const [activeSection, setActiveSection] = useState("addCourse");
  const [searchId, setSearchId] = useState("");
  const [searchedStudent, setSearchedStudent] = useState(null);
  const [showCourseStudents, setShowCourseStudents] = useState(null);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseError, setCourseError] = useState("");
  const [courseForm, setCourseForm] = useState({
    id: "",
    name: "",
    department: "",
    section: "1",
    teachers: "",
    lectureId: "",
    labId: "",
    start: "",
    end: "",
    days: [],
  });

  const kluBackground = {
    position: "fixed",
    top: "50%",
    left: "50%",
    fontSize: "250px",
    color: "#000",
    opacity: 0.05,
    fontWeight: "bold",
    pointerEvents: "none",
    userSelect: "none",
    transform: "translate(-50%, -50%) rotate(-25deg)",
    zIndex: 0,
  };

  // ------------------- Student Search -------------------
  const handleSearchStudent = () => {
    if (!searchId) return setSearchedStudent(null);
    const registeredCourses = studentRegistrations[searchId] || [];
    setSearchedStudent({ id: searchId, courses: [...registeredCourses] });
  };

  useEffect(() => {
    if (searchedStudent) {
      setSearchedStudent({
        id: searchedStudent.id,
        courses: studentRegistrations[searchedStudent.id] || [],
      });
    }
  }, [studentRegistrations]);

  const handleCourseClick = (courseId) => {
    const students = Object.entries(studentRegistrations)
      .filter(([_, courseIds]) => courseIds.includes(courseId))
      .map(([studentId]) => studentId);
    setShowCourseStudents({ courseId, students });
  };

  // ------------------- Course Add/Edit -------------------
  const handleEditCourse = (course) => {
    setEditingCourse(course.id);
    setCourseForm({
      id: course.id,
      name: course.name,
      department: course.department,
      section: course.section,
      teachers: course.teachers.join(", "),
      lectureId: course.lectureId || "",
      labId: course.labId || "",
      start: course.start || "",
      end: course.end || "",
      days: course.days || [],
    });
  };

  const handleRemoveCourse = (courseId) => {
    if (window.confirm("Are you sure you want to remove this course?")) {
      removeCourse(courseId);
    }
  };

  const handleSaveCourse = () => {
    const requiredFields = ["id", "name", "department", "section", "teachers", "start", "end", "days"];
    for (let field of requiredFields) {
      if (field === "days" && courseForm.days.length === 0) {
        setCourseError("Please select at least one day.");
        return;
      }
      if (["id","name","department","section","teachers","start","end"].includes(field) &&
          (!courseForm[field] || courseForm[field].trim() === "")) {
        setCourseError(`Please fill in the ${field} field.`);
        return;
      }
    }

    setCourseError("");

    const courseData = {
      ...courseForm,
      teachers: courseForm.teachers.split(",").map((t) => t.trim()),
    };

    if (editingCourse) {
      updateCourse(editingCourse, courseData);
      setEditingCourse(null);
    } else {
      addCourse(courseData);
    }

    setCourseForm({
      id: "",
      name: "",
      department: "",
      section: "1",
      teachers: "",
      lectureId: "",
      labId: "",
      start: "",
      end: "",
      days: [],
    });
  };

  const handleCancelEdit = () => {
    setEditingCourse(null);
    setCourseForm({
      id: "",
      name: "",
      department: "",
      section: "1",
      teachers: "",
      lectureId: "",
      labId: "",
      start: "",
      end: "",
      days: [],
    });
    setCourseError("");
  };

  // ------------------- Styles -------------------
  const sidebarStyle = {
    background: "linear-gradient(180deg,#1565c0,#1976d2)",
    color: "#fff",
    padding: "30px 15px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: "100vh",
  };
  const sidebarButton = (isActive) => ({
    background: isActive ? "rgba(255,255,255,0.2)" : "transparent",
    border: "none",
    color: "#fff",
    padding: "12px 16px",
    borderRadius: 8,
    textAlign: "left",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 15,
    display: "flex",
    alignItems: "center",
    gap: 10,
    transition: "0.3s",
    width: "100%",
  });
  const logoutBtn = {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.3)",
    color: "#ffebee",
    padding: "12px 16px",
    borderRadius: 8,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontWeight: "bold",
    transition: "0.3s",
  };
  const input = {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #ccc",
    fontSize: 16,
  };
  const button = {
    padding: "10px 18px",
    border: "none",
    borderRadius: 8,
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    marginRight: 10,
  };
  const saveBtn = { ...button, background: "linear-gradient(45deg,#2e7d32,#81c784)" };
  const cancelBtn = { ...button, background: "#f44336" };
  const editBtn = { ...button, background: "#ff9800" };
  const removeBtn = { ...button, background: "#e53935" };
  const impersonateBtn = { ...button, background: "#2196f3" };
  const card = {
    background: "#fff",
    padding: 25,
    borderRadius: 12,
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    marginBottom: 20,
  };
  const sectionTitle = {
    fontWeight: "bold",
    fontSize: 22,
    marginBottom: 15,
    color: "#1976d2",
  };

  // ------------------- JSX -------------------
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "240px 1fr",
        minHeight: "100vh",
        background: "#f4f6f8",
      }}
    >
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <div>
          <button onClick={onLogout} style={{ ...logoutBtn, marginBottom: 20 }}>
            <LogOut size={18} /> Logout
          </button>
          <h2 style={{ textAlign: "center", marginBottom: 30 }}>Admin Panel</h2>
          <button
            style={sidebarButton(activeSection === "addCourse")}
            onClick={() => setActiveSection("addCourse")}
          >
            <Plus size={18} /> Add / Edit Course
          </button>
          <button
            style={sidebarButton(activeSection === "searchStudent")}
            onClick={() => setActiveSection("searchStudent")}
          >
            <Search size={18} /> Search Student
          </button>
          <button
            style={sidebarButton(activeSection === "coursesOverview")}
            onClick={() => setActiveSection("coursesOverview")}
          >
            <Users size={18} /> Courses Overview
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div>
        <div
          style={{
            background: "#fff",
            padding: "15px 25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            fontWeight: 700,
            fontSize: 22,
            color: "#1565c0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          KLU Admin Dashboard
          <div style={{ fontSize: 16, color: "#555" }}>Welcome, {adminName}</div>
        </div>

        <div style={{ padding: 30 }}>
          {/* Add / Edit Course */}
          {/* Add / Edit Course */}
{activeSection === "addCourse" && (
  <div style={card}>
    <div style={sectionTitle}>
      {editingCourse ? "Edit Course" : "Add New Course"}
    </div>

    {courseError && (
      <div style={{ color: "red", fontWeight: "bold", marginBottom: 10 }}>
        {courseError}
      </div>
    )}

    <input
      placeholder="Course ID"
      value={courseForm.id}
      onChange={(e) => setCourseForm({ ...courseForm, id: e.target.value })}
      style={input}
    />
    <input
      placeholder="Course Name"
      value={courseForm.name}
      onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
      style={input}
    />
    <input
      placeholder="Department"
      value={courseForm.department}
      onChange={(e) =>
        setCourseForm({ ...courseForm, department: e.target.value })
      }
      style={input}
    />
    <input
      placeholder="Section"
      value={courseForm.section}
      onChange={(e) => setCourseForm({ ...courseForm, section: e.target.value })}
      style={input}
    />
    <input
      placeholder="Credits"
      type="number"
      value={courseForm.credits || ""}
      onChange={(e) =>
        setCourseForm({ ...courseForm, credits: Number(e.target.value) })
      }
      style={input}
    />
    <input
      placeholder="Teachers (comma separated)"
      value={courseForm.teachers}
      onChange={(e) =>
        setCourseForm({ ...courseForm, teachers: e.target.value })
      }
      style={input}
    />
    <input
      placeholder="Lecture ID (optional)"
      value={courseForm.lectureId}
      onChange={(e) =>
        setCourseForm({ ...courseForm, lectureId: e.target.value })
      }
      style={input}
    />
    <input
      placeholder="Lab ID (optional)"
      value={courseForm.labId}
      onChange={(e) => setCourseForm({ ...courseForm, labId: e.target.value })}
      style={input}
    />
    <input
      type="time"
      placeholder="Start Time"
      value={courseForm.start}
      onChange={(e) => setCourseForm({ ...courseForm, start: e.target.value })}
      style={input}
    />
    <input
      type="time"
      placeholder="End Time"
      value={courseForm.end}
      onChange={(e) => setCourseForm({ ...courseForm, end: e.target.value })}
      style={input}
    />
    <div style={{ marginBottom: 12 }}>
      <strong>Select Days:</strong>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 5 }}>
        {["Mon","Tue","Wed","Thu","Fri","Sat"].map((day) => (
          <label key={day} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <input
              type="checkbox"
              checked={courseForm.days.includes(day)}
              onChange={(e) => {
                if (e.target.checked) {
                  setCourseForm({ ...courseForm, days: [...courseForm.days, day] });
                } else {
                  setCourseForm({ ...courseForm, days: courseForm.days.filter(d => d !== day) });
                }
              }}
            />
            {day}
          </label>
        ))}
      </div>
    </div>

    <div>
      <button onClick={handleSaveCourse} style={saveBtn}>
        {editingCourse ? "Update" : "Add Course"}
      </button>
      {editingCourse && (
        <button onClick={handleCancelEdit} style={cancelBtn}>
          Cancel
        </button>
      )}
    </div>
  </div>
)}


          {/* Search Student */}
          {activeSection === "searchStudent" && (
            <div style={card}>
              <div style={sectionTitle}>Search Student</div>
              <input
                type="text"
                placeholder="Enter Student ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                style={input}
              />
              <button onClick={handleSearchStudent} style={saveBtn}>
                Search
              </button>

              {searchedStudent && (
                <div style={{ marginTop: 15 }}>
                  <strong>Student ID: </strong> {searchedStudent.id}
                  <div>
                    <strong>Registered Courses:</strong>
                    {searchedStudent.courses.length === 0 ? (
                      <p>No courses registered</p>
                    ) : (
                      <ul>
                        {searchedStudent.courses.map((cid) => {
                          const course = courses.find((c) => c.id === cid);
                          if (!course) return null;
                          return (
                            <li key={cid}>
                              {course.id} - {course.name}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                  <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                    {searchedStudent.courses.length > 0 && (
                      <button
                        onClick={() => removeStudentRegistrations(searchedStudent.id)}
                        style={cancelBtn}
                      >
                        Cancel Registration
                      </button>
                    )}
                    <button
                      onClick={() => onImpersonateStudent(searchedStudent.id)}
                      style={impersonateBtn}
                    >
                      <UserCheck size={16} /> Impersonate Student
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Courses Overview */}
 {/* Courses Overview */}
{activeSection === "coursesOverview" && (
  <div style={{ display: "flex", gap: 20 }}>
    <div style={{ flex: 1 }}>
      <div style={card}>
        <div style={sectionTitle}>Courses Overview</div>
        {courses.map((course) => {
          const registeredStudents = Object.entries(studentRegistrations)
            .filter(([_, courseIds]) => courseIds.includes(course.id))
            .map(([studentId]) => studentId);

          const isOpen = showCourseStudents?.courseId === course.id;

          return (
            <div
              key={course.id}
              style={{
                padding: "10px 12px",
                borderBottom: "1px solid #ddd",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>
                {course.id} - {course.name} (Section {course.section}) - Dept: {course.department}
              </span>
              <div style={{ display: "flex", gap: 5 }}>
                <button style={editBtn} onClick={() => handleEditCourse(course)}>
                  Edit
                </button>
                <button style={removeBtn} onClick={() => handleRemoveCourse(course.id)}>
                  Remove
                </button>
                <button
                  style={saveBtn}
                  onClick={() => {
                    if (isOpen) setShowCourseStudents(null);
                    else
                      setShowCourseStudents({
                        courseId: course.id,
                        students: registeredStudents,
                        capacity: course.capacity || 60,
                      });
                  }}
                >
                  {isOpen ? "Hide Students" : `View Students (${registeredStudents.length})`}
                </button>
              </div>

              {/* Show student list below course info */}
              {isOpen && (
                <div
                  style={{
                    marginTop: 10,
                    padding: 10,
                    background: "#f1f1f1",
                    borderRadius: 8,
                    width: "100%",
                  }}
                >
                  <div>
                    <strong>Total Capacity:</strong> {showCourseStudents.capacity}
                  </div>
                  <div>
                    <strong>Registered Students ({registeredStudents.length}):</strong>
                  </div>
                  {registeredStudents.length === 0 ? (
                    <p>No students registered</p>
                  ) : (
                    <ul style={{ marginTop: 5 }}>
                      {registeredStudents.map((sid) => (
                        <li key={sid}>{sid}</li> // Only student ID shown here
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  </div>
)}

        </div>
      </div>
    </div>
  );
}
