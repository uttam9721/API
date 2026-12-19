
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { MdEmail, MdLock } from "react-icons/md";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    console.log("Login Response:", res.data);

    const token = res.data.token;

    if (token) {
      localStorage.setItem("token", token);
    }
    if (res.data?.user?._id) {
      localStorage.setItem("userId", res.data.user._id);
    }

    navigate("/");

  } catch (error) {
    console.log("Login Error:", error.response?.data || error.message);
  }
};

  return (
    <div className="min-h-screen bg-[#FFFBF7] text-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-rose-100 rounded-2xl p-8 shadow-lg shadow-rose-900/5">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-wide text-gray-900">
            Laventra<span className="text-rose-700">.</span>
          </h1>
          <p className="text-xs text-gray-400 mt-2 tracking-widest">
            WELCOME BACK
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
              Email
            </label>

            <div className="relative">
              <MdEmail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full bg-[#FFFBF7] border border-rose-200 focus:border-rose-600 rounded-lg pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
              Password
            </label>

            <div className="relative">
              <MdLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full bg-[#FFFBF7] border border-rose-200 focus:border-rose-600 rounded-lg pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-rose-700 hover:bg-rose-800 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer shadow-sm"
          >
            Login
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-rose-700 hover:text-rose-600 font-medium"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
