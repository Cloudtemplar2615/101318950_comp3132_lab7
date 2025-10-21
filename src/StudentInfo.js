import React from "react";

function StudentInfo({ name, studentId, course, lab, email }) {
  return (
    <div className="info-card">
      <h2>Student Information</h2>
      <ul>
        <li><strong>Name:</strong> {name}</li>
        <li><strong>Student ID:</strong> {studentId}</li>
        <li><strong>Course:</strong> {course}</li>
        <li><strong>Lab:</strong> {lab}</li>
        <li><strong>Email:</strong> {email}</li>
      </ul>
    </div>
  );
}

export default StudentInfo;
