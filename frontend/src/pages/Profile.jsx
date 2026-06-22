import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import {
  FaUser,
  FaEnvelope,
  FaFileMedical,
  FaHeartbeat,
  FaRobot,
} from "react-icons/fa";

function Profile() {
  const [user, setUser] = useState(null);

  const [stats, setStats] = useState({
    reports: 0,
    symptoms: 0,
    chats: 0,
  });

  useEffect(() => {
    fetchProfile();
    fetchStats();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get(
        "/profile"
      );

      setUser(response.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await api.get(
        "/profile-stats"
      );

      setStats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-[70vh]">
          <h1 className="text-2xl font-bold">
            Loading Profile...
          </h1>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2">
            View your account and health activity.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <div className="flex flex-col items-center">

              <div className="w-28 h-28 rounded-full bg-blue-600 text-white flex items-center justify-center text-5xl mb-4">
                <FaUser />
              </div>

              <h2 className="text-2xl font-bold">
                {user.name}
              </h2>

              <p className="text-gray-500">
                Patient Account
              </p>

            </div>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-600" />

                <span>
                  {user.email}
                </span>
              </div>

            </div>

          </div>

          <div className="lg:col-span-2">

            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-white rounded-3xl shadow-lg p-6">

                <FaFileMedical className="text-blue-600 text-4xl mb-4" />

                <h3 className="text-gray-500">
                  Reports Uploaded
                </h3>

                <p className="text-4xl font-bold">
                  {stats.reports}
                </p>

              </div>

              <div className="bg-white rounded-3xl shadow-lg p-6">

                <FaHeartbeat className="text-green-600 text-4xl mb-4" />

                <h3 className="text-gray-500">
                  Symptoms Analyzed
                </h3>

                <p className="text-4xl font-bold">
                  {stats.symptoms}
                </p>

              </div>

              <div className="bg-white rounded-3xl shadow-lg p-6">

                <FaRobot className="text-purple-600 text-4xl mb-4" />

                <h3 className="text-gray-500">
                  AI Conversations
                </h3>

                <p className="text-4xl font-bold">
                  {stats.chats}
                </p>

              </div>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 mt-6">

              <h2 className="text-2xl font-bold mb-5">
                Account Summary
              </h2>

              <div className="space-y-3">

                <p>
                  <strong>Name:</strong>{" "}
                  {user.name}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {user.email}
                </p>

                <p>
                  <strong>Total Reports:</strong>{" "}
                  {stats.reports}
                </p>

                <p>
                  <strong>Total Symptoms:</strong>{" "}
                  {stats.symptoms}
                </p>

                <p>
                  <strong>Total Chats:</strong>{" "}
                  {stats.chats}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Profile;