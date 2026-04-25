// src/Student.js

import React from "react";

function Student(props) {
  return (
    <div className="student-card">
      <h2>{props.name}</h2>
      <p><strong>Register No:</strong> {props.registerNumber}</p>
      <p><strong>Department:</strong> {props.department}</p>
    </div>
  );
}

export default Student;