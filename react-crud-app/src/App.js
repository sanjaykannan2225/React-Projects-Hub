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
    }
  ]);

  const [editStudent, setEditStudent] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const deleteStudent = (id) => {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  };

  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );
    setEditStudent(null);
  };

  return (
    <div className="main-container">
      <div className="crud-card">
        <h1>Student CRUD App</h1>
        <p className="subtitle">
          Add • Edit • Update • Delete Student Details
        </p>

        <StudentForm
          addStudent={addStudent}
          editStudent={editStudent}
          updateStudent={updateStudent}
        />

        <StudentTable
          students={students}
          deleteStudent={deleteStudent}
          setEditStudent={setEditStudent}
        />
      </div>

      <footer className="footer">
        <h3>Created by Sanjay k</h3>
        <p>
          React CRUD Application using useState with modern UI/UX
        </p>

        <div className="social-icons">
          <span>🖤</span>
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