import React, { useState } from "react";
import "./App.css";
import StudentInfo from "./StudentInfo";



function App() {
  const [student] = useState({
    name: "Fredrich Tan",
    studentId: "101318950",
    course: "COMP 3123 Full Stack Development I",
    lab: "7",
    email: "101318950@georgebrown.ca",
  });


  return (
    <div className="App">
      <header className="App-header">
        <h1>React Lab Week 09</h1>
        <p>Using State and Props</p>
      </header>


      <StudentInfo
        name={student.name}
        studentId={student.studentId}
        course={student.course}
        lab={student.lab}
        email={student.email}
      />

      <footer>
        <p>© 2025 George Brown College</p>
      </footer>
    </div>
  );
}

export default App;

