import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        { username, password }
      );

      alert(res.data.msg);
      navigate("/");

    } catch (err) {

      if (err.response && err.response.data) {
        alert(err.response.data.msg);
      } else {
        alert("Register failed");
      }

    }
  }

  return (
    <div className="center">

      <form className="card" onSubmit={handleSubmit}>

        <div className="title">Register</div>

        <input
          className="input"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="btn">
          Register
        </button>

      </form>

    </div>
  );
}
