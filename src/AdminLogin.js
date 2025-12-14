import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin({ setIsLoggedIn }) {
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

    if (data.user.role !== "admin") return setError("Not authorized as admin.");

    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("user", JSON.stringify(data.user));
    setIsLoggedIn(true);
    navigate("/admin");
  };

  return (
    <div>
      <h2>Admin Login</h2>
      <input placeholder="Username or Email" onChange={e => setFormData({ ...formData, usernameOrEmail: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setFormData({ ...formData, password: e.target.value })} />
      {error && <p>{error}</p>}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default AdminLogin;
