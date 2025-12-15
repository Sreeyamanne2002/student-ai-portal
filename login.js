import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "./login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "student" && password === "student123") {
      localStorage.setItem("role", "STUDENT");
      navigate("/home");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
     <div className="login-container">
      <img src={logo} alt="logo" className="logo" />

      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

      <button onClick={handleLogin}>Login</button>

      <p className="link">Forgot Password?</p>

      <button className="secondary">Login with Gmail</button>
      <button className="secondary">Organisation Login</button>
    </div>
  );
}

export default Login;
