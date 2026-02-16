import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



const navigate = useNavigate();

const login = async () => {
  const res = await axios.post("http://localhost:5000/api/admin/login", {
    email,
    password,
  });

  localStorage.setItem("token", res.data.token);
  navigate("/admin/dashboard");
};


  return (
    <div>
      <h2>Admin Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}
