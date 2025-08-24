import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/register.css"; 

function Register() {
  const [role, setRole] = useState("Admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await axios.post("/auth/register", { role, username, password });
      alert(res.data.msg);
      navigate("/");
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  const handleCancel = () => {
    navigate("/"); // redirects to login page
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Create Account</h2>

        <select 
          className="register-input"
          value={role} 
          onChange={(e) => setRole(e.target.value)}
        >
          <option>Admin</option>
          <option>Placement Coordinator</option>
          <option>Company</option>
          <option>Student</option>
        </select>

        <input 
          className="register-input" 
          placeholder="Username" 
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          className="register-input" 
          type="password" 
          placeholder="Password" 
          onChange={(e) => setPassword(e.target.value)} 
        />

        <div className="register-buttons">
          <button className="register-button" onClick={handleRegister}>
            Register
          </button>
          <button className="cancel-button" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;

