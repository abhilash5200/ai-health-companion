import {
  FaHome,
  FaFileMedical,
  FaHeartbeat,
  FaHistory,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="w-72 h-screen bg-white border-r shadow-sm fixed left-0 top-0">

      {/* Logo Section */}
      <div className="p-6 border-b">

        <h1 className="text-2xl font-bold text-blue-600">
          AI Health Companion
        </h1>

        <p className="text-gray-500 text-sm">
          Healthcare Intelligence
        </p>

      </div>

      {/* Navigation */}
      <div className="flex flex-col p-4 gap-2">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/report-analyzer"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition"
        >
          <FaFileMedical />
          Report Analyzer
        </Link>

        <Link
          to="/symptom-checker"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition"
        >
          <FaHeartbeat />
          Symptom Analyzer
        </Link>

        <Link
          to="/history"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition"
        >
          <FaHistory />
          History
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition"
        >
          <FaUser />
          Profile
        </Link>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 rounded-lg bg-red-500 text-white mt-6 hover:bg-red-600 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>
  );
}

export default Sidebar;