// src/StudentList.js

import React from "react";
import Student from "./Student";

function StudentList() {
  const students = [
    {
      id: 1,
      name: "Sanjay",
      registerNumber: "25UCT0120",
      department: "Computer Technology"
    },
    {
      id: 2,
      name: "Mayandi Raja",
      registerNumber: "25UCT0113",
      department: "Computer Technology"
    },
    {
      id: 3,
      name: "Chandru",
      registerNumber: "25UCT0103",
      department: "Computer technology"
    }
  ];

  return (
    <div className="student-list">
      {students.map((student) => (
        <Student
          key={student.id}
          name={student.name}
          registerNumber={student.registerNumber}
          department={student.department}
        />
      ))}
    </div>
  );
}

export default StudentList;