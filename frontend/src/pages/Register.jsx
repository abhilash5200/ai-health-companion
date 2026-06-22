import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaVenusMars,
  FaBirthdayCake,
  FaHeartbeat,
} from "react-icons/fa";

import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.age ||
      !formData.gender
    ) {
      alert("Please fill all fields");
      return;
    }

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await api.post("/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        age: Number(formData.age),
        gender: formData.gender,
      });

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      alert(
        error?.response?.data?.message ||
        "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      <div className="hidden lg:flex bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex-col justify-center items-center p-12">

        <FaHeartbeat className="text-8xl mb-8" />

        <h1 className="text-5xl font-bold text-center">
          AI Health Companion
        </h1>

        <p className="mt-6 text-xl text-center max-w-md">
          Create your healthcare account
          and unlock AI-powered medical
          insights, report analysis and
          symptom intelligence.
        </p>

      </div>

      <div className="flex items-center justify-center bg-slate-50 p-8">

        <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-10">

          <h2 className="text-4xl font-bold text-center mb-2">
            Create Account
          </h2>

          <p className="text-center text-gray-500 mb-8">
            Join AI Health Companion
          </p>

          <div className="space-y-5">

            <div className="relative">
              <FaUser className="absolute left-4 top-4 text-gray-400" />

              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-xl pl-12 p-3"
              />
            </div>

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

            <div className="grid md:grid-cols-2 gap-4">

              <div className="relative">
                <FaBirthdayCake className="absolute left-4 top-4 text-gray-400" />

                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full border rounded-xl pl-12 p-3"
                />
              </div>

              <div className="relative">
                <FaVenusMars className="absolute left-4 top-4 text-gray-400" />

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full border rounded-xl pl-12 p-3"
                >
                  <option value="">
                    Select Gender
                  </option>

                  <option value="Male">
                    Male
                  </option>

                  <option value="Female">
                    Female
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

            </div>

            <div className="relative">
              <FaLock className="absolute left-4 top-4 text-gray-400" />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border rounded-xl pl-12 p-3"
              />
            </div>

            <div className="relative">
              <FaLock className="absolute left-4 top-4 text-gray-400" />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full border rounded-xl pl-12 p-3"
              />
            </div>

            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

            <p className="text-center">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-semibold"
              >
                Login
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;