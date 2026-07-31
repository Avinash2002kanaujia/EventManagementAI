import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser(form);

      login(response.token, response.role);

      alert("Login Successful");

      navigate(response.role === "Admin" ? "/admin/dashboard" : "/dashboard");
    } catch (err) {
      console.error(err);
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 p-8 rounded-xl w-96"
      >
        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          className="w-full p-3 mb-4 rounded bg-slate-700"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />

        <input
          className="w-full p-3 mb-6 rounded bg-slate-700"
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />

        <button
          className="w-full bg-cyan-500 py-3 rounded-lg hover:bg-cyan-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
