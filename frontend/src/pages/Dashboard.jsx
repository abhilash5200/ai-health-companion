import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import {
  FaFileMedical,
  FaHeartbeat,
  FaUser,
  FaArrowRight,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    reports: 0,
    symptoms: 0,
    chats: 0,
  });

  const [profile, setProfile] = useState(null);

  const [dashboardActivity, setDashboardActivity] =
    useState({
      reports: [],
      symptoms: [],
    });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const statsRes = await api.get(
        "/my-dashboard-stats"
      );

      const profileRes = await api.get(
        "/profile"
      );

      const activityListRes =
        await api.get(
          "/dashboard-activity"
        );

      setStats(statsRes.data);

      setProfile(
        profileRes.data.user
      );

      setDashboardActivity(
        activityListRes.data
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Welcome Section */}

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-3xl p-8 shadow-lg">

          <h1 className="text-4xl font-bold">
            Welcome Back,
            {profile?.name
              ? ` ${profile.name}`
              : " User"} 👋
          </h1>

          <p className="mt-3 text-lg">
            Manage reports,
            symptoms and
            AI-powered health
            insights.
          </p>

        </div>

        {/* Statistics */}

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <FaFileMedical className="text-4xl text-blue-600 mb-4" />

            <h3 className="text-gray-500">
              Reports Uploaded
            </h3>

            <p className="text-4xl font-bold">
              {stats.reports}
            </p>

          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <FaHeartbeat className="text-4xl text-green-600 mb-4" />

            <h3 className="text-gray-500">
              Symptoms Analyzed
            </h3>

            <p className="text-4xl font-bold">
              {stats.symptoms}
            </p>

          </div>

          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <FaUser className="text-4xl text-purple-600 mb-4" />

            <h3 className="text-gray-500">
              AI Conversations
            </h3>

            <p className="text-4xl font-bold">
              {stats.chats}
            </p>

          </div>

        </div>

        {/* Quick Actions */}

        <div>

          <h2 className="text-2xl font-bold mb-5">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div
              onClick={() =>
                navigate("/report-analyzer")
              }
              className="bg-white rounded-3xl p-6 shadow-lg cursor-pointer hover:scale-105 transition"
            >
              <FaFileMedical className="text-4xl text-blue-600 mb-4" />

              <h3 className="font-bold">
                Upload Report
              </h3>

            </div>

            <div
              onClick={() =>
                navigate("/symptom-checker")
              }
              className="bg-white rounded-3xl p-6 shadow-lg cursor-pointer hover:scale-105 transition"
            >
              <FaHeartbeat className="text-4xl text-green-600 mb-4" />

              <h3 className="font-bold">
                Analyze Symptoms
              </h3>

            </div>

            <div
              onClick={() =>
                navigate("/history")
              }
              className="bg-white rounded-3xl p-6 shadow-lg cursor-pointer hover:scale-105 transition"
            >
              <FaArrowRight className="text-4xl text-orange-500 mb-4" />

              <h3 className="font-bold">
                View History
              </h3>

            </div>

            <div
              onClick={() =>
                navigate("/profile")
              }
              className="bg-white rounded-3xl p-6 shadow-lg cursor-pointer hover:scale-105 transition"
            >
              <FaUser className="text-4xl text-cyan-600 mb-4" />

              <h3 className="font-bold">
                My Profile
              </h3>

            </div>

          </div>

        </div>

        {/* Profile + Activity */}

        <div className="grid lg:grid-cols-2 gap-6">

          {/* Profile */}

          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <h2 className="text-2xl font-bold mb-5">
              Profile Summary
            </h2>

            {profile && (
              <div className="space-y-3">

                <p>
                  <strong>Name:</strong>{" "}
                  {profile.name}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {profile.email}
                </p>

                <p>
                  <strong>Age:</strong>{" "}
                  {profile.age || "Not Provided"}
                </p>

                <p>
                  <strong>Gender:</strong>{" "}
                  {profile.gender || "Not Provided"}
                </p>

              </div>
            )}

          </div>

          {/* Activity */}

          <div className="bg-white rounded-3xl p-6 shadow-lg">

            <h2 className="text-2xl font-bold mb-5">
              Recent Reports
            </h2>

            <div className="space-y-3 mb-6">

              {dashboardActivity.reports
                .length === 0 ? (
                <p className="text-gray-500">
                  No reports uploaded yet.
                </p>
              ) : (
                dashboardActivity.reports.map(
                  (report, index) => (
                    <div
                      key={index}
                      className="border rounded-lg p-3"
                    >
                      📄 {report.filename}
                    </div>
                  )
                )
              )}

            </div>

            <hr className="my-6" />

            <h2 className="text-2xl font-bold mb-5">
              Recent Symptom Analyses
            </h2>

            <div className="space-y-3">

              {dashboardActivity.symptoms
                .length === 0 ? (
                <p className="text-gray-500">
                  No symptom analyses yet.
                </p>
              ) : (
                dashboardActivity.symptoms.map(
                  (symptom, index) => (
                    <div
                      key={index}
                      className="border rounded-lg p-3"
                    >
                      🩺 {symptom.symptoms}
                    </div>
                  )
                )
              )}

            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Dashboard;