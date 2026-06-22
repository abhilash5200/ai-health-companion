import { Link } from "react-router-dom";
import { FaHeartbeat } from "react-icons/fa";

function PublicNavbar() {
  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <FaHeartbeat className="text-blue-600 text-3xl" />

          <div>
            <h1 className="font-bold text-xl">
              AI Health Companion
            </h1>

            <p className="text-xs text-gray-500">
              AI Healthcare Platform
            </p>
          </div>
        </Link>

        <div className="hidden md:flex gap-8 font-medium">

          <a href="#features">
            Features
          </a>

          <a href="#how-it-works">
            How It Works
          </a>

          <a href="#contact">
            Contact
          </a>

        </div>

        <div className="flex gap-3">

          <Link
            to="/login"
            className="px-5 py-2 border rounded-lg"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg"
          >
            Register
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default PublicNavbar;