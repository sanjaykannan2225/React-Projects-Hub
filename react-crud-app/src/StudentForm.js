// src/StudentForm.js

import React, { useState, useEffect } from "react";

function StudentForm({
  addStudent,
  editStudent,
  updateStudent
}) {
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setRegNo(editStudent.regNo);
      setDepartment(editStudent.department);
    }
  }, [editStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !regNo || !department) {
      alert("Please fill all fields");
      return;
    }

    const studentData = {
      name,
      regNo,
      department
    };

    if (editStudent) {
      updateStudent({
        ...studentData,
        id: editStudent.id
      });
    } else {
      addStudent(studentData);
    }

    setName("");
    setRegNo("");
    setDepartment("");
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Register Number"
        value={regNo}
        onChange={(e) => setRegNo(e.target.value)}
      />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <button type="submit">
        {editStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;