import React, { useState, useEffect } from "react";
import "./App.css";
import defaultImage from "./assets/kalyan akash.jpeg"; // Correct the import path

function App() {
  const [profile, setProfile] = useState({
    name: "",
    rollNumber: "",
    department: "",
    year: "",
    email: "",
    image: defaultImage, // Use the imported image as default
  });
  const [isEditing, setIsEditing] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("studentProfile"));
    if (savedProfile) {
      setProfile(savedProfile);
      setIsEditing(false);
    }
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfile({ ...profile, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const { name, rollNumber, department, year, email } = profile;
    if (!name || !rollNumber || !department || !year || !email) {
      setError("All fields are required.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("studentProfile", JSON.stringify(profile));
      setIsEditing(false);
      setLoading(false);
    }, 1000);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleClear = () => {
    localStorage.removeItem("studentProfile");
    setProfile({
      name: "",
      rollNumber: "",
      department: "",
      year: "",
      email: "",
      image: defaultImage,
    });
    setIsEditing(true);
  };

  return (
    <div className="app">
      <div className="card">
        <div className="avatar">
          {profile.image ? (
            <img src={profile.image} alt="Profile" className="profile-pic" />
          ) : (
            profile.name ? profile.name[0].toUpperCase() : "?"
          )}
        </div>
        <h2>{profile.name || "Student Name"}</h2>
        <p className="role-label">Student</p>
        {isEditing ? (
          <div className="form">
            <div className="input-group">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              <label>Profile Picture</label>
            </div>
            {["name", "rollNumber", "department", "year", "email"].map((field) => (
              <div className="input-group" key={field}>
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  value={profile[field]}
                  onChange={handleChange}
                  required
                />
                <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              </div>
            ))}
            {error && <p className="error">{error}</p>}
            <button
              className={`btn save-btn ${loading ? "loading" : ""}`}
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Profile"}
            </button>
          </div>
        ) : (
          <div className="details">
            <p><strong>Roll Number:</strong> {profile.rollNumber}</p>
            <p><strong>Department:</strong> {profile.department}</p>
            <p><strong>Year:</strong> {profile.year}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <div className="actions">
              <button className="btn edit-btn" onClick={handleEdit}>
                Edit Profile
              </button>
              <button className="btn clear-btn" onClick={handleClear}>
                Clear Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
