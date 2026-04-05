import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";

export default function Register() {
  const [fullName, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await register({ fullName, email, password });
      alert("Register successful");
      navigate("/login");
    } catch (error) {
  console.error(error);
  console.log(error.response?.data);
  alert(error.response?.data?.message || "Register failed");
}};

  return (
    <div className="page">
      <div className="auth-box">
        <h2>Register</h2>
        <input
          type="text"
          placeholder="Enter name"
          value={fullName}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleRegister} className="submit-btn">
          Register
        </button>
      </div>
    </div>
  );
}