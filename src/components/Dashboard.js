
import React, { useState } from "react";

import AddStudent from "./AddStudent";
import StudentList from "./StudentList";
import "./Dashboard.css";

function Dashboard() {

  // Store Student Details
  const [students, setStudents] = useState([]);

  // Search State
  const [search, setSearch] = useState("");

  // Add Student Function
  const addStudent = (student) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      student
    ]);
  };

  // Delete Student Function
  const deleteStudent = (id) => {
    setStudents((previousStudents) =>
      previousStudents.filter(
        (student) => student.id !== id
      )
    );
  };

  // Search Student by Name or Roll Number
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">

      {/* Header Section */}
      <header className="header">
        <h1>Student Management System</h1>
        <p>Manage and organize student records easily</p>
      </header>

      <main className="container">

        {/* Total Students Card */}
        <div className="count-card">
          <h3>Total Students</h3>
          <h1>{students.length}</h1>
          <p>Registered Students</p>
        </div>

        {/* Add Student Component */}
        <AddStudent addStudent={addStudent} />

        {/* Student List Component */}
        <StudentList
          students={filteredStudents}
          search={search}
          setSearch={setSearch}
          deleteStudent={deleteStudent}
        />

      </main>

    </div>
  );
}

export default Dashboard;
