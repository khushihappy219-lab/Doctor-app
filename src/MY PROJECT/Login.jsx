import React, { useState } from "react";
import clinicare from "../assets/loginimg.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields ❌");
      return;
    }

    // Local Storage me data save
    localStorage.setItem("loginData", JSON.stringify(form));

    alert("Login Successful ✅");

    // Form Reset
    setForm({
      email: "",
      password: "",
      remember: false,
    });

    // login page par navigate
    navigate("/home");
  };

  return (
    <div
      className="h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${clinicare})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-black/40 backdrop-blur-md p-10 rounded-2xl shadow-2xl w-[350px]"
      >
        <h1 className="text-2xl text-white font-bold text-center mb-6">
          Login to your account
        </h1>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-lg outline-none"
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded-lg outline-none"
        />

        {/* Remember */}
        <div className="flex items-center gap-2 text-white text-sm mb-4">
          <input
            type="checkbox"
            name="remember"
            checked={form.remember}
            onChange={handleChange}
          />
          <label>Remember Me</label>
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-4">
          <button
            type="button"
            className="text-blue-300 hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Login
        </button>

        {/* home Link */}
        <p className="text-center text-white mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-300 cursor-pointer hover:underline"
          >
            Signup first
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;