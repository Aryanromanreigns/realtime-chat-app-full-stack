import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {

      console.log("LOGIN TRY:", { username, password });

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { username, password }
      );

      console.log("LOGIN SUCCESS:", res.data);

      login(res.data.token, res.data.username);
      navigate("/chat");

    } catch (err) {

      if (err.response && err.response.data) {
        alert(err.response.data.msg);
        console.log("LOGIN ERROR:", err.response.data);
      } else {
        alert("Login failed");
        console.log(err.message);
      }

    }
  }

  return (
    <div className="center">

      <form className="card" onSubmit={handleSubmit}>

        <div className="title">Login</div>

        <input
          className="input"
          placeholder="Username"
          autoComplete="username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="btn">
          Login
        </button>

        <p style={{ marginTop: 15 }}>
          No account? <Link to="/register">Register</Link>
        </p>

      </form>

    </div>
  );
}
