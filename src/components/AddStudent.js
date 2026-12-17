
import React, { useState } from "react";
import "./AddStudent.css";

function AddStudent({ addStudent }) {

  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    if (
      !name.trim() ||
      !rollNumber.trim() ||
      !department.trim() ||
      !email.trim() ||
      !phone.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    // Create New Student
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      rollNumber: rollNumber.trim(),
      department: department.trim(),
      email: email.trim(),
      phone: phone.trim()
    };

    // Add Student to Dashboard
    addStudent(newStudent);

    // Clear Input Fields
    setName("");
    setRollNumber("");
    setDepartment("");
    setEmail("");
    setPhone("");
  };

  return (
    <section className="form-section">

      {/* Form Header */}
      <div className="form-heading">
        <div>
          <h2>Add New Student</h2>
          <p>Enter student details to create a new record</p>
        </div>

        <span className="form-icon">+</span>
      </div>

      {/* Student Form */}
      <form onSubmit={handleSubmit}>

        {/* Student Name */}
        <div className="input-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Roll Number */}
        <div className="input-group">
          <label>Roll Number</label>
          <input
            type="text"
            placeholder="Enter roll number"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            required
          />
        </div>

        {/* Department */}
        <div className="input-group">
          <label>Department</label>
          <input
            type="text"
            placeholder="Enter department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Phone Number */}
        <div className="input-group">
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          + Add Student
        </button>

      </form>
    </section>
  );
}

export default AddStudent;
