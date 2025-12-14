import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setServerError("");
  };

  const handleRegister = async () => {
    let newErrors = {};
    const { fullName, username, email, phone, address, password, confirmPassword } = formData;

    if (!fullName) newErrors.fullName = "Full Name is required.";
    if (!username) newErrors.username = "Username is required.";
    if (!email) {
      newErrors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) newErrors.email = "Enter a valid email.";
    }
    if (!phone) {
      newErrors.phone = "Phone Number is required.";
    } else {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(phone)) newErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!address) newErrors.address = "Address is required.";
    if (!password) newErrors.password = "Password is required.";
    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        const response = await fetch("http://localhost:5000/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            email,
            password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setServerError(data.message || "Something went wrong.");
          return;
        }

        alert("Registered successfully!");
        navigate("/login");
      } catch (err) {
        setServerError("Server not responding. Please try again later.");
      }
    }
  };

  return (
    <div className="register-container" role="main" aria-label="Register form">
      <h2>📝 Register</h2>

      <input
        className="register-input"
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        aria-label="Full Name"
      />
      {errors.fullName && <p className="register-error">{errors.fullName}</p>}

      <input
        className="register-input"
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
        aria-label="Username"
      />
      {errors.username && <p className="register-error">{errors.username}</p>}

      <input
        className="register-input"
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        aria-label="Email"
      />
      {errors.email && <p className="register-error">{errors.email}</p>}

      <input
        className="register-input"
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        aria-label="Phone Number"
      />
      {errors.phone && <p className="register-error">{errors.phone}</p>}

      <input
        className="register-input"
        type="text"
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        aria-label="Address"
      />
      {errors.address && <p className="register-error">{errors.address}</p>}

      <input
        className="register-input"
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        aria-label="Password"
      />
      {errors.password && <p className="register-error">{errors.password}</p>}

      <input
        className="register-input"
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange}
        aria-label="Confirm Password"
      />
      {errors.confirmPassword && <p className="register-error">{errors.confirmPassword}</p>}

      {serverError && <p className="register-error">{serverError}</p>}

      <button className="register-button" onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

export default Register;
