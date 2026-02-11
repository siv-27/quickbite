import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/login", { email, password });
    login(res.data);
    navigate("/dashboard");
  };
return (
  <div className="login-container">
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Welcome Back</h2>
      <input 
        type="email"
        placeholder="Email Address" 
        onChange={(e) => setEmail(e.target.value)} 
        required
      />
      <input 
        type="password" 
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} 
        required
      />
      <button type="submit">Login</button>
      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666' }}>
        Don't have an account? <a href="/register" style={{ color: '#ff6b6b' }}>Sign Up</a>
      </p>
    </form>
  </div>
);
}
