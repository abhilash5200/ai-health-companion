import { Link, useNavigate } from "react-router-dom";
import {
  FaHeartbeat,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <FaHeartbeat
            className="text-blue-600 text-3xl"
          />

          <div>
            <h1 className="text-xl font-bold text-gray-800">
              AI Health Companion
            </h1>

            <p className="text-xs text-gray-500">
              Smart Healthcare Platform
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <Link
            to="/"
            className="hover:text-blue-600 transition"
          >
            Home
          </Link>

          <Link
            to="/dashboard"
            className="hover:text-blue-600 transition"
          >
            Dashboard
          </Link>

          <Link
            to="/symptom-checker"
            className="hover:text-blue-600 transition"
          >
            Symptoms
          </Link>

          <Link
            to="/report-analyzer"
            className="hover:text-blue-600 transition"
          >
            Reports
          </Link>

          <Link
            to="/prediction-history"
            className="hover:text-blue-600 transition"
          >
            History
          </Link>

          <Link
            to="/profile"
            className="hover:text-blue-600 transition flex items-center gap-2"
          >
            <FaUserCircle />
            Profile
          </Link>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;