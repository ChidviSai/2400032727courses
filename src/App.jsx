import React, { useState, useEffect } from "react"; // <-- include useEffect

import DepartmentSelection from "./components/DepartmentSelection";
import CourseList from "./components/CourseList";
import Timetable from "./components/Timetable";
import Overview from "./components/Overview";
import { motion } from "framer-motion";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { FiUser, FiLock } from 'react-icons/fi';
import AdminPanel from "./components/AdminPanel";
import ScheduleView from "./components/ScheduleView";
import { SAMPLE_COURSES } from "./data/SampleCourses";
import { SAMPLE_STUDENTS, SAMPLE_ADMINS } from "./data/SampleUsers";
import ReCAPTCHA from "react-google-recaptcha";

export default function App() {
  const [userRole, setUserRole] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [impersonateRole, setImpersonateRole] = useState("");
  const [impersonatedStudentId, setImpersonatedStudentId] = useState("");
  const [selectedDept, setSelectedDept] = useState("CSE");
  const [selectedSection, setSelectedSection] = useState("");
  const [registeredIds, setRegisteredIds] = useState([]);
  const [selectedTeachers, setSelectedTeachers] = useState({});
  const [courses, setCourses] = useState(SAMPLE_COURSES || []);
  const [showLogin, setShowLogin] = useState(false);
  const [loginRole, setLoginRole] = useState("");
  const [loginId, setLoginId] = useState("");
  const [captchaWord, setCaptchaWord] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [studentRegistrations, setStudentRegistrations] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [captchaVerified, setCaptchaVerified] = useState(false);
  
const studentId =
  impersonateRole === "student"
    ? impersonatedStudentId
    : loggedInUser?.id;

useEffect(() => {
  if (studentId) {
    localStorage.setItem(
      `kluCourses_${studentId}`,
      JSON.stringify({ registeredIds, selectedTeachers, submitted: submitted[studentId] })
    );
  }
}, [registeredIds, selectedTeachers, submitted, studentId]);
useEffect(() => {
  const savedUser = JSON.parse(localStorage.getItem("kluUser"));
  if (savedUser) {
    setLoggedInUser(savedUser);
    setUserRole(savedUser.role || (SAMPLE_STUDENTS.find(s => s.id === savedUser.id) ? "student" : "admin"));
  }
}, []);


  // ------------------- Styles -------------------
const kluBackground = {
  position: "fixed",
  top: "50%",
  left: "50%",
  fontSize: "220px",
  color: "#1976d2",
  opacity: 0.1,
  fontWeight: "bold",
  pointerEvents: "none",
  userSelect: "none",
  transform: "translate(-50%, -50%) rotate(-25deg)",
};

// Modal overlay
const modalOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

// Modal content
const modalContent = {
  background: "linear-gradient(135deg, #2196f3, #64b5f6)",
  padding: "40px 30px",
  borderRadius: "20px",
  boxShadow: "0 15px 30px rgba(0,0,0,0.3)",
  width: "380px",
  textAlign: "center",
  position: "relative",
  color: "#fff",
  fontWeight: "bold",
  border: "2px solid #1976d2",
};


// Input container and style
const inputContainer = { position: "relative", marginBottom: "25px" };
const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: "10px",
  border: "none",
  outline: "none",
  fontSize: "16px",
  marginTop: "10px",
  background: "rgba(255,255,255,0.9)",
  color: "#333",
};

const floatingLabel = {
  position: "absolute",
  left: "16px",
  top: "10px",
  color: "#555",
  fontSize: "14px",
  pointerEvents: "none",
  transition: "0.2s ease all",
};
const inputFocusLabel = {
  top: "-8px",
  left: "12px",
  fontSize: "12px",
  color: "#fff",
  backgroundColor: "rgba(33, 150, 243, 0.8)",
  padding: "0 4px",
};


// Buttons
const authButtonStyle = {
  padding: "14px 36px",
  fontSize: "16px",
  fontWeight: "bold",
  borderRadius: "12px",
  border: "none",
  cursor: "pointer",
  color: "#fff",
  background: "linear-gradient(135deg,#1976d2,#64b5f6)",
  marginRight: 12,
  boxShadow: "0 6px 15px rgba(25,118,210,0.4)",
  transition: "0.3s ease",
};
const authButtonHover = {
  transform: "translateY(-2px)",
  boxShadow: "0 8px 18px rgba(25,118,210,0.5)",
};

const logoutButton = {
  padding: "12px 28px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg,#f44336,#e57373)",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 6px 15px rgba(244,67,54,0.4)",
  transition: "0.3s ease",
};

const impersonateButton = {
  ...logoutButton,
  background: "linear-gradient(135deg,#ff9800,#ffb74d)",
};

const gridItem = {
  background: "#fff",
  padding: "25px",
  borderRadius: "20px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
  marginBottom: "25px",
  transition: "0.3s ease",
};

const submitButtonStyle = {
  padding: "14px 36px",
  background: "linear-gradient(135deg,#2e7d32,#81c784)",
  border: "none",
  borderRadius: "12px",
  color: "#fff",
  fontWeight: "bold",
  fontSize: "16px",
  cursor: "pointer",
  boxShadow: "0 6px 18px rgba(46,125,50,0.4)",
  transition: "0.3s ease",
};

const impersonateInfoStyle = {
  textAlign: "center",
  marginBottom: 25,
  fontWeight: "bold",
  color: "#1565c0",
  fontSize: "16px",
};

// Section buttons (student panel)
const sectionButton = (active) => ({
  marginRight: 12,
  padding: 12,
  borderRadius: 12,
  background: active
    ? "linear-gradient(135deg,#2e7d32,#81c784)"
    : "linear-gradient(135deg,#64b5f6,#1976d2)",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: active
    ? "0 6px 18px rgba(46,125,50,0.4)"
    : "0 6px 18px rgba(25,118,210,0.4)",
  transition: "0.3s ease",
});

// Registration alert
const registrationAlertStyle = {
  textAlign: "center",
  color: "#d32f2f",
  fontWeight: "bold",
  marginBottom: 20,
  fontSize: "15px",
};

  // ------------------- Authentication -------------------
const generateCaptcha = (length = 6) => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let randomWord = "";
  for (let i = 0; i < length; i++) {
    randomWord += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  setCaptchaWord(randomWord);
  setCaptchaInput("");
  setCaptchaVerified(false);
};



  useEffect(() => {
    if (showLogin) generateCaptcha();
  }, [showLogin]);

  const handleLogin = () => {
  // Check CAPTCHA first
  if (captchaInput.toUpperCase() !== captchaWord) {
    alert("Incorrect CAPTCHA! Please try again.");
    generateCaptcha(6); // regenerate CAPTCHA
    return;
  }

  // CAPTCHA verified
  setCaptchaVerified(true);

  if (loginRole === "student") {
    const student = SAMPLE_STUDENTS.find(
      (s) => s.id === loginId && s.password === loginPassword
    );
    if (student) {
      setUserRole("student");
      setLoggedInUser(student);
      setShowLogin(false);
      alert(`Welcome, ${student.name}!`);
    } else {
      alert("Invalid Student ID or Password");
      generateCaptcha(6); // regenerate CAPTCHA
    }
  } else if (loginRole === "admin") {
    const admin = SAMPLE_ADMINS.find(
      (a) => a.id === loginId && a.password === loginPassword
    );
    // Persist user in localStorage
localStorage.setItem("kluUser", JSON.stringify(
  loginRole === "student" ? student : admin
));

    if (admin) {
      setUserRole("admin");
      setLoggedInUser(admin);
      setShowLogin(false);
      alert(`Welcome, Admin ${admin.id}!`);
    } else {
      alert("Invalid Admin ID or Password");
      generateCaptcha(6); // regenerate CAPTCHA
    }
  }
};



  const logout = () => {
    setUserRole("");
    setLoggedInUser(null);
    setImpersonateRole("");
    setImpersonatedStudentId("");
    resetSelections();
    setLoginId("");
    setLoginPassword("");
  };

  // ------------------- Impersonation -------------------
  const handleImpersonateStudent = (studentId) => {
    if (!studentId) return;

    const studentExists = SAMPLE_STUDENTS.find((s) => s.id === studentId);
    if (!studentExists) {
      alert("Student ID not found");
      return;
    }

    setImpersonatedStudentId(studentId);
    setImpersonateRole("student");

    const registrations = studentRegistrations[studentId] || [];
    setRegisteredIds([...registrations]);

    const teachers = {};
    registrations.forEach((id) => {
      teachers[id] = selectedTeachers[id] || "";
    });
    setSelectedTeachers(teachers);
  };

  const stopImpersonate = () => {
    setImpersonateRole("");
    setImpersonatedStudentId("");
    resetSelections();
  };

  const resetSelections = () => {
    setSelectedDept("CSE");
    setSelectedSection("");
    setRegisteredIds([]);
    setSelectedTeachers({});
  };

  // ------------------- Student Registration -------------------


  const canRegister =
    studentId &&
    !submitted[studentId] &&
    !(impersonateRole === "student" && submitted[studentId]);

  const registerCourse = (course) => {
    if (!canRegister) return;
    if (registeredIds.includes(course.id)) return;
    setRegisteredIds((prev) => [...prev, course.id]);
    if (course.labId) setRegisteredIds((prev) => [...prev, course.labId]);
  };
  // Calculate total credits
const totalCredits = registeredIds.reduce((sum, id) => {
  const course = courses.find(c => c.id === id);
  // Only count credits if course has credits (skip labs)
  return sum + (course?.credits || 0);
}, 0);



  const unregisterCourse = (course) => {
    if (!canRegister) return;
    setRegisteredIds((prev) =>
      prev.filter((id) => id !== course.id && id !== course.labId)
    );
    setSelectedTeachers((prev) => {
      const copy = { ...prev };
      delete copy[course.id];
      if (course.labId) delete copy[course.labId];
      return copy;
    });
  };

  const selectTeacher = (courseId, teacher) => {
    if (!canRegister) return;
    setSelectedTeachers((prev) => {
      const newSelection = { ...prev, [courseId]: teacher };
      const course = courses.find((c) => c.id === courseId);
      if (course?.labId) newSelection[course.labId] = teacher;
      return newSelection;
    });
  };

  const handleSubmit = () => {
    if (!studentId) return;
    if (submitted[studentId]) return alert("Already submitted!");

    const selectedCourses = courses.filter(
      (c) => registeredIds.includes(c.id) && !c.id.endsWith("L")
    );
    if (selectedCourses.length !== 10)
      return alert("you must select all required courses!");

    const updatedTeachers = { ...selectedTeachers };
    selectedCourses.forEach((course) => {
      if (!updatedTeachers[course.id])
        updatedTeachers[course.id] =
          course.teachers[Math.floor(Math.random() * course.teachers.length)];
      const lab = courses.find((c) => c.lectureId === course.id);
      if (lab) updatedTeachers[lab.id] = updatedTeachers[course.id];
    });

    setSelectedTeachers(updatedTeachers);
    setStudentRegistrations((prev) => ({
      ...prev,
      [studentId]: [...registeredIds],
    }));
    setSubmitted((prev) => ({ ...prev, [studentId]: true }));

    alert(
      `Submitted Courses for Student ID: ${studentId}:\n` +
        selectedCourses
          .map((c) => `${c.id} - ${c.name} (Teacher: ${updatedTeachers[c.id]})`)
          .join("\n")
    );
  };

  const handleCancelRegistration = () => {
    if (!studentId) return;
    if (!window.confirm("Are you sure you want to cancel registration?")) return;

    setSubmitted((prev) => ({ ...prev, [studentId]: false }));
    setStudentRegistrations((prev) => ({ ...prev, [studentId]: [] }));
    setRegisteredIds([]);
    setSelectedTeachers({});
    alert(`Registration for ${studentId} cancelled.`);
  };

  const handleDeptChange = (dept) => {
    if (registeredIds.length > 0 || Object.keys(selectedTeachers).length > 0) {
      if (!window.confirm("Changing department will clear registrations.")) return;
      setRegisteredIds([]);
      setSelectedTeachers({});
    }
    setSelectedDept(dept);
    setSelectedSection("");
  };

  const handleSectionChange = (section) => {
    if (registeredIds.length > 0 || Object.keys(selectedTeachers).length > 0) {
      if (!window.confirm("Changing section will clear registrations.")) return;
      setRegisteredIds([]);
      setSelectedTeachers({});
    }
    setSelectedSection(section);
  };

  const filteredCourses = courses.filter(
    (c) =>
      c.department === selectedDept &&
      (selectedSection === "" || c.section.toString() === selectedSection)
  );

  // ------------------- JSX -------------------
  return (
    <div
      style={{
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f0f2f5",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <div style={kluBackground}>KLU</div>

      {/* Login Buttons */}
      {!userRole && (
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <button
            style={authButtonStyle}
            onClick={() => {
              setLoginRole("student");
              setShowLogin(true);
            }}
          >
            Student Login
          </button>
          <button
            style={authButtonStyle}
            onClick={() => {
              setLoginRole("admin");
              setShowLogin(true);
            }}
          >
            Admin Login
          </button>
        </div>
      )}

      {/* Login Modal */}
      {/* Login Modal */}
{showLogin && (
  <Modal
    open={showLogin}
    onClose={() => setShowLogin(false)}
    aria-labelledby="login-modal-title"
    aria-describedby="login-modal-description"
  >
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 380,
        bgcolor: 'background.paper',
        borderRadius: 3,
        boxShadow: 24,
        p: 4,
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        textAlign: 'center',
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
        Login as {loginRole}
      </Typography>

      {/* ID Field */}
      <TextField
        label="Enter ID"
        variant="outlined"
        fullWidth
        value={loginId}
        onChange={(e) => setLoginId(e.target.value)}
        InputProps={{
          startAdornment: <FiUser style={{ marginRight: 8 }} />,
        }}
      />

      {/* Password Field */}
      <TextField
        label="Enter Password"
        type="password"
        variant="outlined"
        fullWidth
        value={loginPassword}
        onChange={(e) => setLoginPassword(e.target.value)}
        InputProps={{
          startAdornment: <FiLock style={{ marginRight: 8 }} />,
        }}
      />

      {/* CAPTCHA after password */}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
        <Typography
          onClick={() => generateCaptcha(6)} // refresh on click
          sx={{
            fontSize: 24,
            fontWeight: 'bold',
            letterSpacing: 4,
            color: '#d32f2f',
            background: '#fff',
            padding: '10px 20px',
            borderRadius: 2,
            userSelect: 'none',
            cursor: 'pointer', // indicate clickable
          }}
        >
          {captchaWord}
        </Typography>

        <TextField
          label="Enter CAPTCHA"
          variant="outlined"
          fullWidth
          value={captchaInput}
          onChange={(e) => {
            const input = e.target.value.toUpperCase();
            setCaptchaInput(input);
            setCaptchaVerified(input === captchaWord); // verify on input
          }}
        />
      </Box>

      {/* Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleLogin}
          sx={{ flex: 1 }}
          
        >
          Login
        </Button>

        <Button
          variant="outlined"
          color="secondary"
          onClick={() => setShowLogin(false)}
          sx={{ flex: 1 }}
        >
          Cancel
        </Button>
      </Box>
    </Box>
  </Modal>
)}






      {impersonateRole === "student" && (
  <div style={{ textAlign: "center", marginBottom: 20 }}>
    <span style={impersonateInfoStyle}>
      Impersonating Student: {impersonatedStudentId}
    </span>
    <button
      onClick={stopImpersonate}
      style={{
        ...logoutButton,
        marginLeft: 10,
        background: "linear-gradient(90deg,#ff9800,#ffb74d)",
      }}
    >
      Stop Impersonating
    </button>
  </div>
)}


      {/* Student Panel */}
     {/* Student Panel */}
{(userRole === "student" || impersonateRole === "student") && (
  <div style={{ ...gridItem, position: "relative" }}>
    {/* Header with Logout and Logged-in Info */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
        background: "linear-gradient(90deg, #1565c0, #1976d2)",
        color: "white",
        padding: "14px 24px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      }}
    >
      <div style={{ fontSize: 20, fontWeight: "bold" }}>
        🎓 Logged in as:{" "}
        {impersonateRole === "student"
          ? impersonatedStudentId
          : loggedInUser?.name || loggedInUser?.id}
      </div>
      <button
        onClick={logout}
        style={{
          background: "linear-gradient(135deg,#f44336,#e57373)",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          padding: "10px 20px",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          transition: "0.3s",
        }}
        onMouseOver={(e) =>
          (e.currentTarget.style.transform = "scale(1.05)")
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.transform = "scale(1)")
        }
      >
        Logout
      </button>
    </div>


    <DepartmentSelection
      selectedDept={selectedDept}
      setSelectedDept={handleDeptChange}
    />

    <div style={{ marginTop: 20 }}>
      {["1", "2"].map((section) => (
        <button
          key={section}
          onClick={() => handleSectionChange(section)}
          style={{
            marginRight: 10,
            padding: 10,
            borderRadius: 8,
            background:
              selectedSection === section
                ? "linear-gradient(45deg,#2e7d32,#81c784)"
                : "linear-gradient(45deg,#64b5f6,#1976d2)",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Section {section}
        </button>
      ))}
    </div>

    {selectedSection && (
      <>
        {!canRegister && (
          <div
            style={{
              textAlign: "center",
              color: "#d32f2f",
              fontWeight: "bold",
              marginBottom: 20,
            }}
          >
            Registration Completed. Please contact Admin to make changes.
          </div>
        )}

        <CourseList
          courses={filteredCourses}
          registeredIds={registeredIds}
          onRegister={registerCourse}
          onUnregister={unregisterCourse}
          selectedTeachers={selectedTeachers}
          selectTeacher={selectTeacher}
          studentRegistrations={studentRegistrations}
          submitted={submitted[studentId]}
        />
        <ScheduleView
          courses={courses}
          registeredIds={registeredIds}
          onUnregister={unregisterCourse}
        />
        <Timetable
  courses={courses}
  registeredIds={registeredIds}
  selectedTeachers={selectedTeachers}
  studentId={studentId}       // pass current student
  submitted={submitted}       // pass submitted state
/>

        <Overview
          courses={courses}
          registeredIds={registeredIds}
          selectedTeachers={selectedTeachers}
        />
<div style={{ textAlign: "center", fontWeight: "bold", marginTop: 15, fontSize: 16 }}>
  Total Credits: {totalCredits}
</div>

        {/* Submit button */}
        <div
          style={{
            textAlign: "center",
            marginTop: 20,
            display: "flex",
            gap: 10,
            justifyContent: "center",
          }}
        >
          <button
            onClick={handleSubmit}
            style={{
              ...submitButtonStyle,
              cursor: canRegister ? "pointer" : "not-allowed",
              opacity: canRegister ? 1 : 0.5,
            }}
            disabled={!canRegister}
          >
            Submit
          </button>
        </div>
      </>
    )}
  </div>
)}


      {/* Admin Panel */}
      {userRole === "admin" && !impersonateRole && (
        <AdminPanel
          adminName={loggedInUser?.id}
          courses={courses}
          studentRegistrations={studentRegistrations}
          addCourse={(updater) =>
            setCourses((prevCourses) =>
              typeof updater === "function" ? updater(prevCourses) : [...prevCourses, updater]
            )
          }
          updateCourse={(id, newData) =>
            setCourses((prevCourses) =>
              prevCourses.map((c) => (c.id === id ? { ...c, ...newData } : c))
            )
          }
          removeCourse={(id) =>
            setCourses((prevCourses) =>
              prevCourses.filter((c) => c.id !== id && c.lectureId !== id)
            )
          }
          removeStudentRegistrations={(studentId) => {
            setStudentRegistrations((prev) => {
              const updated = { ...prev };
              delete updated[studentId];
              return updated;
            });
            setSubmitted((prev) => ({ ...prev, [studentId]: false }));
            if (studentId === impersonatedStudentId) {
              setRegisteredIds([]);
              setSelectedTeachers({});
            }
            alert(`All registrations for ${studentId} have been cancelled.`);
          }}
          onLogout={logout}
          onImpersonateStudent={handleImpersonateStudent}
        />
      )}
    </div>
  );
}
