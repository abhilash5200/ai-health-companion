import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get("/analytics");
      setAnalytics(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load analytics");
    }
  };

  if (!analytics) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold">
          Loading Analytics...
        </h1>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Admin Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h2 className="text-lg font-semibold">
            Total Users
          </h2>
          <p className="text-4xl font-bold text-blue-600 mt-3">
            {analytics.total_users}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h2 className="text-lg font-semibold">
            Predictions
          </h2>
          <p className="text-4xl font-bold text-green-600 mt-3">
            {analytics.total_predictions}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h2 className="text-lg font-semibold">
            Reports Analyzed
          </h2>
          <p className="text-4xl font-bold text-purple-600 mt-3">
            {analytics.total_reports}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h2 className="text-lg font-semibold">
            Chatbot Questions
          </h2>
          <p className="text-4xl font-bold text-red-600 mt-3">
            {analytics.chatbot_questions}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;