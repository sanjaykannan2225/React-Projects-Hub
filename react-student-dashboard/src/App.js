// src/App.js

import React, { useState } from "react";
import StudentForm from "./StudentForm";
import StudentTable from "./StudentTable";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Sanjay",
      regNo: "22CS101",
      department: "Computer Science"
    },
    {
      id: 2,
      name: "Priya",
      regNo: "22IT102",
      department: "Information Technology"
    }
  ]);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );
    setStudents(updatedStudents);
  };

  return (
    <div className="main-container">
      <div className="dashboard-card">
        <h1>Student Dashboard</h1>
        <p className="subtitle">
          React + Bootstrap Student Management System
        </p>

        <StudentForm addStudent={addStudent} />
        <StudentTable
          students={students}
          deleteStudent={deleteStudent}
        />
      </div>

      {/* Footer */}
      <footer className="footer">
        <h3>Created by Sanjay k</h3>

        <p>
          React + Bootstrap Student Dashboard with Add & Delete Features
        </p>

        <div className="social-icons">
          <span>🔥</span>
          <span>💻</span>
          <span>🚀</span>
          <span>⚛️</span>
        </div>

        <p className="copyright">
          © 2026 Sanjay k. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;