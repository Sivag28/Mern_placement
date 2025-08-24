import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/login.css"; 

function Login() {
  const [role, setRole] = useState("Admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("/auth/login", { role, username, password });
      alert(res.data.msg);

      if (res.data.role === "Admin") navigate("/admin");
      else if (res.data.role === "Placement Coordinator") navigate("/coordinator");
      else if (res.data.role === "Company") navigate("/company");
      else navigate("/student");
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">🔐 Login</h2>

        <select 
          className="login-select"
          value={role} 
          onChange={(e) => setRole(e.target.value)}
        >
          <option>Admin</option>
          <option>Placement Coordinator</option>
          <option>Company</option>
          <option>Student</option>
        </select>

        <input 
          className="login-input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          className="login-input"
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
        <button className="register-btn" onClick={() => navigate("/register")}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Login;

