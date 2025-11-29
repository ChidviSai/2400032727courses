import React, { useRef } from "react";
import { Calendar, Download } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function Timetable({ courses, registeredIds, selectedTeachers }) {
  const timetableRef = useRef(null);

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const registeredCourses = courses.filter((c) => registeredIds.includes(c.id));

  if (registeredCourses.length === 0)
    return (
      <div style={{ textAlign: "center", marginTop: 20 }}>
        No registered courses to display.
      </div>
    );

  // Collect unique start times and sort
  const timeSlots = Array.from(
    new Set(
      registeredCourses.flatMap((c) => [c.start, c.end])
    )
  ).sort();

  const getCourseAt = (day, time) =>
    registeredCourses.find(
      (c) => c.days.includes(day) && c.start <= time && c.end > time
    );

  const cardStyle = {
    marginTop: 30,
    marginBottom: 30,
    maxWidth: "95%",
    marginLeft: "auto",
    marginRight: "auto",
    padding: 20,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
  };

  const titleStyle = {
    textAlign: "center",
    color: "#1976d2",
    fontWeight: "bold",
    fontSize: 20,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
  };

  const tableStyle = {
    borderCollapse: "collapse",
    width: "100%",
    textAlign: "center",
    minWidth: 600,
  };

  const headerCell = {
    border: "1px solid #ccc",
    padding: 10,
    fontWeight: "bold",
    background: "#e3f2fd",
    color: "#0d47a1",
  };

  const cellStyle = {
    border: "1px solid #ccc",
    padding: 10,
    verticalAlign: "top",
    minWidth: 100,
  };

  const courseStyle = (isLab) => ({
    fontWeight: "bold",
    color: "#0d47a1",
    backgroundColor: isLab ? "#ffe0b2" : "#e3f2fd",
    borderRadius: 6,
    padding: "6px 8px",
    marginBottom: 4,
  });

  const teacherStyle = { fontSize: "0.85em", color: "#555" };
  const timeStyle = { fontSize: "0.8em", color: "#333" };
  const creditStyle = { fontSize: "0.85em", color: "#2e7d32", fontWeight: "bold" };

  const downloadTimetable = () => {
    if (!timetableRef.current) return;

    html2canvas(timetableRef.current, { scale: 3 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "pt", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgProps = pdf.getImageProperties(imgData);
      const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);
      pdf.save("timetable.pdf");
    });
  };

  return (
    <div style={cardStyle}>
      <div style={titleStyle}>
        <Calendar size={20} color="#1565c0" /> Timetable
        <button
          onClick={downloadTimetable}
          style={{
            marginLeft: 20,
            padding: "6px 12px",
            borderRadius: 6,
            border: "none",
            backgroundColor: "#2e7d32",
            color: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Download size={16} /> Download PDF
        </button>
      </div>

      <div style={{ overflowX: "auto" }} ref={timetableRef}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headerCell}>Time</th>
              {daysOfWeek.map((day) => (
                <th key={day} style={headerCell}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((time) => (
              <tr key={time}>
                <td style={cellStyle}>{time}</td>
                {daysOfWeek.map((day) => {
                  const course = getCourseAt(day, time);
                  if (!course) return <td key={day} style={cellStyle}>-</td>;

                  const isLab = course.name.toLowerCase().includes("lab");

                  return (
                    <td key={day} style={cellStyle}>
                      <div style={courseStyle(isLab)}>
                        {course.name} ({course.id})
                      </div>
                      <div style={creditStyle}>Credits: {course.credits || 0}</div>
                      <div style={teacherStyle}>
                        Teacher: {selectedTeachers?.[course.id] || "Not Selected"}
                      </div>
                      <div style={timeStyle}>
                        {course.start} - {course.end}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
