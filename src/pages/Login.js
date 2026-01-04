import { useEffect, useState } from "react";

import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import Carousel3D from "../components/carousel3D";
import TypingText from "../components/TypingText";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

useEffect(() => {
  if (localStorage.getItem("token")) {
    navigate("/matches");
  }
}, [navigate]);


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/matches");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white px-4 py-6">

             {/* 3D Carousel */}
  <Carousel3D />
      {/* 🔥 Dynamic Typing Text */}
      <div className=" mt-8 mb-10 text-center">
        <TypingText />
        <p className="mt-3 text-gray-400 text-lg">
          Live matches • Favorites • Instant updates
        </p>
      </div>

      {/* 🔐 Login Card */}
      <div className="bg-gray-800/90 backdrop-blur-md p-5 rounded-2xl w-full max-w-md shadow-2xl border border-gray-700">
        <h2 className="text-3xl font-bold text-center mb-2 text-blue-400">
          Welcome Back
        </h2>

        {error && (
          <p className="text-red-400 text-center mb-2">{error}</p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition-all p-3 rounded-lg font-semibold text-lg"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-5 text-gray-400">
          No account?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

