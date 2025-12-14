import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function UserLogin({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ usernameOrEmail: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!formData.usernameOrEmail || !formData.password) {
      setError("Please enter all fields.");
      return;
    }

    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    if (!response.ok) return setError(data.message);

    if (data.user.role !== "user") return setError("Not authorized as user.");

    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("user", JSON.stringify(data.user));
    setIsLoggedIn(true);
    navigate("/profile");
  };

  return (
    <div>
      <h2>User Login</h2>
      <input placeholder="Username or Email" onChange={e => setFormData({ ...formData, usernameOrEmail: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setFormData({ ...formData, password: e.target.value })} />
      {error && <p>{error}</p>}
      <button onClick={handleLogin}>Login</button>
      <p><Link to="/register">Register</Link></p>
    </div>
  );
}

export default UserLogin;
