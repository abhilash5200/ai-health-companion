import { useEffect, useState } from "react";
import api from "../services/api";

function ReportHistory() {
  const [reports, setReports] =
    useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response =
        await api.get("/my-reports");

      setReports(
        response.data.reports
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-5">
        Recent Reports
      </h2>

      <div className="space-y-3">

        {reports.map(
          (report, index) => (
            <div
              key={index}
              className="border rounded-xl p-4"
            >
              📄 {report.filename}
            </div>
          )
        )}

      </div>

    </div>
  );
}

export default ReportHistory;