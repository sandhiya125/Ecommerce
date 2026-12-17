
import React from "react";
import "./StudentList.css";

function StudentList({
  students,
  search,
  setSearch,
  deleteStudent
}) {

  return (
    <section className="table-section">

      {/* Table Header */}
      <div className="table-heading">
        <div>
          <h2>Student Details</h2>
          <p>View and manage all student records</p>
        </div>

        <span className="student-count">
          {students.length} Records
        </span>
      </div>

      {/* Search Box */}
      <div className="search-box">
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search by name or roll number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Student Table */}
      <div className="table-container">
        <table>

          <thead>
            <tr>
              <th>Student Name</th>
              <th>Roll Number</th>
              <th>Department</th>
              <th>Email Address</th>
              <th>Phone Number</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (

              students.map((student) => (

                <tr key={student.id}>

                  <td className="student-name">
                    {student.name}
                  </td>

                  <td>{student.rollNumber}</td>

                  <td>
                    <span className="department-badge">
                      {student.department}
                    </span>
                  </td>

                  <td>{student.email}</td>

                  <td>{student.phone}</td>

                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="6" className="empty-message">
                  No student records found
                </td>
              </tr>

            )}

          </tbody>

        </table>
      </div>

    </section>
  );
}

export default StudentList;
