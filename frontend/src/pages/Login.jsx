import React, { useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      login(res.data);

      if (res.data.user.designation === "Job Provider")
        navigate("/dashboard/provider");
      else navigate("/dashboard/finder");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={submit}>
        <input name="email" placeholder="Email" onChange={change} />
        <br /><br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={change}
        />
        <br /><br />
        <button>Login</button>
      </form>
    </div>
  );
};

export default Login;
