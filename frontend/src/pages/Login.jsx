import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaHeartbeat,
} from "react-icons/fa";

import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleLogin = async () => {
    if (
      !formData.email ||
      !formData.password
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response =
        await api.post(
          "/login",
          formData
        );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      navigate("/dashboard");
    } catch (error) {
      alert(
        error?.response?.data?.message ||
        "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      <div className="hidden lg:flex bg-gradient-to-br from-blue-700 to-cyan-500 text-white flex-col justify-center items-center p-12">

        <FaHeartbeat className="text-8xl mb-8" />

        <h1 className="text-5xl font-bold text-center">
          Welcome Back
        </h1>

        <p className="mt-6 text-xl text-center max-w-md">
          Access your AI-powered
          healthcare dashboard,
          medical reports,
          symptom analysis,
          and health assistant.
        </p>

      </div>

      <div className="flex items-center justify-center bg-slate-50 p-8">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-4xl font-bold text-center mb-2">
            Sign In
          </h2>

          <p className="text-center text-gray-500 mb-8">
            Continue your healthcare journey
          </p>

          <div className="space-y-5">

            <div className="relative">
              <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-xl pl-12 p-3"
              />
            </div>

            <div className="relative">
              <FaLock className="absolute left-4 top-4 text-gray-400" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border rounded-xl pl-12 p-3"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-4"
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>

            <div className="flex justify-between text-sm">

              <label className="flex gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <button
                type="button"
                className="text-blue-600"
              >
                Forgot Password?
              </button>

            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
            >
              {loading
                ? "Signing In..."
                : "Login"}
            </button>

            <p className="text-center">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 font-semibold"
              >
                Register
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;