// src/StudentTable.js

import React from "react";

function StudentTable({ students, deleteStudent }) {
  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Register No</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.regNo}</td>
              <td>{student.department}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;