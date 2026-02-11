import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import './Register.css'

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      // after successful registration → go to login
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.error || "Registration failed"
      );
    }
  };

  return (
  <div className="auth-container">
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Create Account</h2>
      <p className="subtitle">Join our community of chefs!</p>

      {error && <div className="error-message">{error}</div>}

      <div className="input-group">
        <input
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="auth-btn">Sign Up</button>

      <p className="footer-text">
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </form>
  </div>
);
}
