import React, { useState } from "react";
import "../syle/login.css";

const Logins = ({ onClose, openSignup, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleInput = (event) => {
    const { name, value } = event.target;
    if (name === "email") setEmail(value);
    else if (name === "password") setPassword(value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    let getdata;
    try {
      const stored = JSON.parse(localStorage.getItem("users"));
      getdata = Array.isArray(stored) ? stored : [];
    } catch {
      getdata = [];
    }

    const matchedUser = getdata.find(
      (user) => user.email === email && user.password === password
    );

    if (matchedUser) {
      alert("Login successful");
      setMessage("");
      localStorage.setItem("currentUser", JSON.stringify(matchedUser)); // optional
      onLoginSuccess(matchedUser);
      onClose();
    } else {
      setMessage("Invalid email or password");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="close-btn" onClick={onClose}>✖</button>

        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Email:</label>
            <input type="email" name="email" value={email} onChange={handleInput} required />
          </div>
          <div>
            <label>Password:</label>
            <input type="password" name="password" value={password} onChange={handleInput} required />
          </div>

          {message && <p style={{ color: "red" }}>{message}</p>}

          <button type="submit" className="button">Submit</button>
        </form>

        <p>
          Don't have an account?{" "}
          <span
            className="link"
            onClick={openSignup}
            style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Logins;
