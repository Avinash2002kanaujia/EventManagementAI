import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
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
      await registerUser(form);

      alert("Registration Successful!");

      navigate("/login");
    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(err.response.data);
      } else {
        alert("Registration Failed");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 w-full max-w-md p-8 rounded-xl shadow-lg"
      >

        <h2 className="text-3xl font-bold text-center mb-8">
          Register
        </h2>

        <input
          className="w-full mb-4 p-3 rounded-lg bg-slate-700"
          placeholder="First Name"
          name="firstName"
          onChange={handleChange}
        />

        <input
          className="w-full mb-4 p-3 rounded-lg bg-slate-700"
          placeholder="Last Name"
          name="lastName"
          onChange={handleChange}
        />

        <input
          className="w-full mb-4 p-3 rounded-lg bg-slate-700"
          placeholder="Email"
          name="email"
          type="email"
          onChange={handleChange}
        />

        <input
          className="w-full mb-4 p-3 rounded-lg bg-slate-700"
          placeholder="Phone"
          name="phone"
          onChange={handleChange}
        />

        <input
          className="w-full mb-6 p-3 rounded-lg bg-slate-700"
          placeholder="Password"
          type="password"
          name="password"
          onChange={handleChange}
        />

        <button
          className="w-full bg-cyan-500 py-3 rounded-lg hover:bg-cyan-600"
        >
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;