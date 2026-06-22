import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaHeartbeat,
  FaFileMedical,
  FaRobot,
  FaChartLine,
  FaShieldAlt,
  FaBolt,
  FaUserMd,
  FaCloudUploadAlt,
} from "react-icons/fa";

import PublicNavbar from "../components/public/PublicNavbar";
import Footer from "../components/public/Footer";

function Home() {
  return (
    <>
      <PublicNavbar />

      <div className="bg-slate-50">

        {/* HERO SECTION */}

        <section className="max-w-7xl mx-auto px-6 py-24">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                AI Powered Healthcare Platform
              </span>

              <h1 className="text-6xl font-bold mt-6 leading-tight text-gray-800">
                Understand Your Health
                With
                <span className="text-blue-600">
                  {" "}Artificial Intelligence
                </span>
              </h1>

              <p className="mt-6 text-xl text-gray-600">
                Upload medical reports,
                analyze symptoms,
                receive intelligent health insights,
                and interact with an AI health assistant.
              </p>

              <div className="flex gap-4 mt-10">

                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold"
                >
                  Get Started
                </Link>

                <Link
                  to="/login"
                  className="border border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold"
                >
                  Login
                </Link>

              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d"
                alt="Healthcare"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>

          </div>

        </section>

        {/* FEATURES */}

        <section
          id="features"
          className="max-w-7xl mx-auto px-6 py-24"
        >
          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Powerful AI Features
            </h2>

            <p className="mt-4 text-gray-600">
              Everything you need to understand your health.
            </p>

          </div>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaHeartbeat className="text-5xl text-blue-600 mb-6" />

              <h3 className="font-bold text-xl mb-3">
                Symptom Analysis
              </h3>

              <p>
                Analyze symptoms using
                advanced AI reasoning.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaFileMedical className="text-5xl text-green-600 mb-6" />

              <h3 className="font-bold text-xl mb-3">
                Report Analysis
              </h3>

              <p>
                Understand complex medical
                reports with AI explanations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaRobot className="text-5xl text-purple-600 mb-6" />

              <h3 className="font-bold text-xl mb-3">
                AI Assistant
              </h3>

              <p>
                Ask health-related questions
                and receive intelligent guidance.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaChartLine className="text-5xl text-orange-500 mb-6" />

              <h3 className="font-bold text-xl mb-3">
                Health Dashboard
              </h3>

              <p>
                Monitor reports,
                predictions and AI insights.
              </p>
            </div>

          </div>

        </section>

        {/* HOW IT WORKS */}

        <section
          id="how-it-works"
          className="bg-white py-24"
        >
          <div className="max-w-7xl mx-auto px-6">

            <div className="text-center mb-16">

              <h2 className="text-5xl font-bold">
                How It Works
              </h2>

            </div>

            <div className="grid md:grid-cols-4 gap-8">

              <div className="text-center">
                <FaCloudUploadAlt className="text-6xl text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold">
                  Upload Report
                </h3>
              </div>

              <div className="text-center">
                <FaRobot className="text-6xl text-purple-600 mx-auto mb-4" />
                <h3 className="font-bold">
                  AI Analysis
                </h3>
              </div>

              <div className="text-center">
                <FaUserMd className="text-6xl text-green-600 mx-auto mb-4" />
                <h3 className="font-bold">
                  Health Insights
                </h3>
              </div>

              <div className="text-center">
                <FaChartLine className="text-6xl text-orange-500 mx-auto mb-4" />
                <h3 className="font-bold">
                  Track Progress
                </h3>
              </div>

            </div>

          </div>
        </section>

        {/* BENEFITS */}

        <section className="max-w-7xl mx-auto px-6 py-24">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Why Choose Us
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaShieldAlt className="text-5xl text-green-600 mb-6" />
              <h3 className="font-bold text-xl">
                Secure
              </h3>
              <p className="mt-3">
                Your health data remains protected.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaBolt className="text-5xl text-yellow-500 mb-6" />
              <h3 className="font-bold text-xl">
                Fast
              </h3>
              <p className="mt-3">
                Get instant AI-powered analysis.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <FaRobot className="text-5xl text-purple-600 mb-6" />
              <h3 className="font-bold text-xl">
                Intelligent
              </h3>
              <p className="mt-3">
                Powered by Gemini AI.
              </p>
            </div>

          </div>

        </section>

      </div>

      <Footer />
    </>
  );
}

export default Home;