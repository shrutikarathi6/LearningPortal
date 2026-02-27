import { useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await API.post("/auth/signup", form);
    login(res.data.token);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="p-5">
      <input
        type="email"
        placeholder="Email"
        className="border p-2 block mb-2"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 block mb-2"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="bg-black text-white px-4 py-2">Login</button>
    </form>
  );
};

export default Login;
