// src/StudentTable.js

import React from "react";

function StudentTable({
  students,
  deleteStudent,
  setEditStudent
}) {
  return (
    <div className="table-box">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Register No</th>
            <th>Department</th>
            <th>Actions</th>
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
                  className="edit-btn"
                  onClick={() => setEditStudent(student)}
                >
                  Edit
                </button>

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