import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import {
  FaFileMedical,
  FaHeartbeat,
  FaRobot,
} from "react-icons/fa";

function History() {
  const [history, setHistory] = useState({
    reports: [],
    symptoms: [],
    chats: [],
  });

  const [activeTab, setActiveTab] =
    useState("reports");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response =
        await api.get("/my-history");

      setHistory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            Health History
          </h1>

          <p className="text-gray-500 mt-2">
            View all your reports,
            symptom analyses,
            and AI conversations.
          </p>

        </div>

        {/* Summary Cards */}

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <FaFileMedical className="text-blue-600 text-4xl mb-4" />

            <h3 className="text-gray-500">
              Reports
            </h3>

            <p className="text-4xl font-bold">
              {history.reports.length}
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <FaHeartbeat className="text-green-600 text-4xl mb-4" />

            <h3 className="text-gray-500">
              Symptom Analyses
            </h3>

            <p className="text-4xl font-bold">
              {history.symptoms.length}
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">

            <FaRobot className="text-purple-600 text-4xl mb-4" />

            <h3 className="text-gray-500">
              AI Chats
            </h3>

            <p className="text-4xl font-bold">
              {history.chats.length}
            </p>

          </div>

        </div>

        {/* Tabs */}

        <div className="flex gap-4 mb-8">

          <button
            onClick={() =>
              setActiveTab("reports")
            }
            className={`px-5 py-3 rounded-xl ${
              activeTab === "reports"
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Reports
          </button>

          <button
            onClick={() =>
              setActiveTab("symptoms")
            }
            className={`px-5 py-3 rounded-xl ${
              activeTab === "symptoms"
                ? "bg-green-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Symptoms
          </button>

          <button
            onClick={() =>
              setActiveTab("chats")
            }
            className={`px-5 py-3 rounded-xl ${
              activeTab === "chats"
                ? "bg-purple-600 text-white"
                : "bg-gray-200"
            }`}
          >
            Chats
          </button>

        </div>

        {/* Reports */}

        {activeTab === "reports" && (

          <div className="space-y-4">

            {history.reports.map(
              (report, index) => (

                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-5"
                >
                  <h3 className="font-bold text-lg">
                    📄 {report.filename}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    Medical report analysis
                  </p>

                </div>

              )
            )}

          </div>

        )}

        {/* Symptoms */}

        {activeTab === "symptoms" && (

          <div className="space-y-4">

            {history.symptoms.map(
              (symptom, index) => (

                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-5"
                >
                  <h3 className="font-bold">
                    Symptom Analysis
                  </h3>

                  <p className="mt-2 text-gray-700">
                    {symptom.symptoms}
                  </p>

                </div>

              )
            )}

          </div>

        )}

        {/* Chats */}

        {activeTab === "chats" && (

          <div className="space-y-4">

            {history.chats.map(
              (chat, index) => (

                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-5"
                >
                  <h3 className="font-bold">
                    Question
                  </h3>

                  <p className="mt-2">
                    {chat.question}
                  </p>

                </div>

              )
            )}

          </div>

        )}

      </div>
    </DashboardLayout>
  );
}

export default History;