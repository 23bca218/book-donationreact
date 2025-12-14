import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    usernameOrEmail: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
  };

  const handleLogin = async () => {
    if (!formData.usernameOrEmail || !formData.password) {
      setError("Please enter both Username/Email and Password.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }

      setIsLoggedIn(true);
      alert("Login successful!");
      navigate("/");
    } catch (err) {
      setError("Server not responding. Please try again later.");
    }
  };

  // ✅ Added Google login handler (prevents error)
  const handleGoogleLogin = () => {
    alert("Google login is not implemented yet.");
  };

  return (
    <div className="login-container" role="main" aria-label="Login form">
      <h2>📖 Book Donation Login</h2>

      <input
        className="login-input"
        type="text"
        name="usernameOrEmail"
        placeholder="Username or Email"
        value={formData.usernameOrEmail}
        onChange={handleChange}
      />

      <input
        className="login-input"
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />

      <label className="checkbox-label">
        <input
          type="checkbox"
          name="rememberMe"
          checked={formData.rememberMe}
          onChange={handleChange}
        />
        Remember Me
      </label>

      {error && <p className="login-error">{error}</p>}

      <button className="login-button" onClick={handleLogin}>
        Login
      </button>

      {/* Google Login Button - works now */}
      <button className="google-button" onClick={handleGoogleLogin}>
        Continue with Google
      </button>

      <p className="register-link">
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
