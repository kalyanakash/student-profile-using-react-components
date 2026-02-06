import { useState, useEffect } from "react";
import "./StudentProfile.css";

const emptyStudent = {
  name: "",
  roll: "",
  department: "",
  year: "",
  email: "",
};

function StudentProfile() {
  const [student, setStudent] = useState(emptyStudent);
  const [isSaved, setIsSaved] = useState(false);
  const [isEditing, setIsEditing] = useState(true);

  // Load from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("studentProfile");
    if (savedProfile) {
      setStudent(JSON.parse(savedProfile));
      setIsSaved(true);
      setIsEditing(false);
    }
  }, []);

  function handleChange(e) {
    setStudent({ ...student, [e.target.name]: e.target.value });
  }

  function handleSave(e) {
    e.preventDefault();

    // basic validation
    if (
      !student.name ||
      !student.roll ||
      !student.department ||
      !student.year ||
      !student.email
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("studentProfile", JSON.stringify(student));
    setIsSaved(true);
    setIsEditing(false);
  }

  function handleEdit() {
    setIsEditing(true);
  }

  function handleClear() {
    localStorage.removeItem("studentProfile");
    setStudent(emptyStudent);
    setIsSaved(false);
    setIsEditing(true);
  }

  return (
    <div className="container">
      {isEditing ? (
        <form className="card" onSubmit={handleSave}>
          <h2>{isSaved ? "Edit Profile" : "Create Profile"}</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={student.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="roll"
            placeholder="Roll Number"
            value={student.roll}
            onChange={handleChange}
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={student.department}
            onChange={handleChange}
          />

          <input
            type="text"
            name="year"
            placeholder="Year"
            value={student.year}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
          />

          <button type="submit">Save Profile</button>
        </form>
      ) : (
        <div className="card profile">
          <div className="avatar">
            {student.name.charAt(0)}
          </div>

          <h2>{student.name}</h2>
          <p className="role">Student</p>

          <div className="info">
            <p><strong>Roll No:</strong> {student.roll}</p>
            <p><strong>Department:</strong> {student.department}</p>
            <p><strong>Year:</strong> {student.year}</p>
            <p><strong>Email:</strong> {student.email}</p>
          </div>

          <button onClick={handleEdit}>Edit Profile</button>
          <button className="danger" onClick={handleClear}>
            Clear Profile
          </button>
        </div>
      )}
    </div>
  );
}

export default StudentProfile;
