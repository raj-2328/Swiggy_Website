import React, { useState } from 'react';
import '../syle/signup.css';

const Signup = ({ onClose, openLogin }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    location: "",
    contact: "",
    date: ""
  });

  const [errors, setErrors] = useState({});
  const [existsError, setExistsError] = useState(""); // to show user exists error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setExistsError(""); // clear exists error when user changes email or any input
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.password.trim()) newErrors.password = "Password is required";
    else if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    else if (!/[A-Za-z]/.test(form.password) || !/[0-9]/.test(form.password)) newErrors.password = "Password must contain letters and numbers";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    let data;
    try {
      const stored = localStorage.getItem("users");
      const parsed = JSON.parse(stored);
      data = Array.isArray(parsed) ? parsed : [];
    } catch {
      data = [];
    }

    // Check if user email already exists
    const userExists = data.some(user => user.email === form.email);
    if (userExists) {
      setExistsError("User with this email already exists. Please login.");
      return; // stop submission here
    }

    data.push(form);
    localStorage.setItem("users", JSON.stringify(data));
    alert("Signup successful!");
    if (onClose) onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="close-btn" onClick={onClose}>✖</button>
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} />
          <span className="error">{errors.name}</span>

          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} />
          <span className="error">{errors.email}</span>
          {existsError && <span className="error">{existsError}</span>}

          <label>Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} />
          <span className="error">{errors.password}</span>

          <label>Location</label>
          <input type="text" name="location" value={form.location} onChange={handleChange} />

          <label>Contact</label>
          <input type="tel" name="contact" value={form.contact} onChange={handleChange} />

          <label>Date of Birth</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} />

          <div className="Login-page">
            Already have an account?{" "}
            <span className="link" onClick={openLogin} style={{ color: "blue", cursor: "pointer" }}>
              Login
            </span>
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
