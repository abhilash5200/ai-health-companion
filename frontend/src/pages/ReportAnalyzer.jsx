import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import ReportChatAssistant from "../components/ReportChatAssistant";
import ReportHistory from "../components/ReportHistory";

import {
  FaDownload,
  FaCloudUploadAlt,
} from "react-icons/fa";

const extractSection = (
  text,
  start,
  end
) => {
  const startIndex = text.indexOf(start);

  if (startIndex === -1) return "";

  const endIndex = end
    ? text.indexOf(end, startIndex)
    : text.length;

  return text
    .substring(
      startIndex + start.length,
      endIndex
    )
    .trim();
};

function ReportAnalyzer() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const executiveSummary = extractSection(
    analysis,
    "EXECUTIVE SUMMARY:",
    "NORMAL FINDINGS:"
  );

  const normalFindings = extractSection(
    analysis,
    "NORMAL FINDINGS:",
    "ABNORMAL FINDINGS:"
  );

  const abnormalFindings = extractSection(
    analysis,
    "ABNORMAL FINDINGS:",
    "POTENTIAL HEALTH CONCERNS:"
  );

  const concerns = extractSection(
    analysis,
    "POTENTIAL HEALTH CONCERNS:",
    "RECOMMENDATIONS:"
  );

  const recommendations = extractSection(
    analysis,
    "RECOMMENDATIONS:",
    "FOLLOW-UP TESTS:"
  );

  const followUpTests = extractSection(
    analysis,
    "FOLLOW-UP TESTS:",
    null
  );

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a report");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post(
        "/upload-report",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      setAnalysis(
        response.data.analysis
      );

      localStorage.setItem(
        "reportAnalysis",
        response.data.analysis
      );
    } catch (error) {
      console.log(error);
      alert(
        "Failed to analyze report"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    window.open(
      "http://127.0.0.1:8000/download-report",
      "_blank"
    );
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            Medical Report Analyzer
          </h1>

          <p className="text-gray-500 mt-2">
            Upload your medical report
            and receive AI-powered
            healthcare insights.
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 border">

          <div className="flex flex-col items-center justify-center">

            <FaCloudUploadAlt
              className="text-6xl text-blue-600 mb-4"
            />

            <h2 className="text-2xl font-bold mb-4">
              Upload Medical Report
            </h2>

            <input
              type="file"
              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }
              className="mb-6"
            />

            <div className="flex gap-4">

              <button
                onClick={handleUpload}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl"
              >
                Analyze Report
              </button>

              <button
                onClick={handleDownload}
                className="bg-green-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
              >
                <FaDownload />
                Download PDF
              </button>

            </div>

          </div>

        </div>

        {loading && (
          <div className="bg-white rounded-3xl shadow-lg mt-8 p-8">

            <h2 className="text-xl font-semibold">
              AI is analyzing your report...
            </h2>

          </div>
        )}

        {analysis && (
          <div className="space-y-6 mt-8">

            <div className="grid lg:grid-cols-2 gap-6">

              <div className="bg-blue-50 rounded-2xl p-6 shadow">
                <h3 className="font-bold text-xl mb-3">
                  Executive Summary
                </h3>

                <div className="whitespace-pre-wrap">
                  {executiveSummary}
                </div>
              </div>

              <div className="bg-green-50 rounded-2xl p-6 shadow">
                <h3 className="font-bold text-xl mb-3">
                  Normal Findings
                </h3>

                <div className="whitespace-pre-wrap">
                  {normalFindings}
                </div>
              </div>

              <div className="bg-red-50 rounded-2xl p-6 shadow border border-red-200">
                <h3 className="font-bold text-xl mb-3 text-red-700">
                  Abnormal Findings
                </h3>

                <div className="whitespace-pre-wrap">
                  {abnormalFindings}
                </div>
              </div>

              <div className="bg-yellow-50 rounded-2xl p-6 shadow">
                <h3 className="font-bold text-xl mb-3">
                  Potential Health Concerns
                </h3>

                <div className="whitespace-pre-wrap">
                  {concerns}
                </div>
              </div>

              <div className="bg-purple-50 rounded-2xl p-6 shadow">
                <h3 className="font-bold text-xl mb-3">
                  Recommendations
                </h3>

                <div className="whitespace-pre-wrap">
                  {recommendations}
                </div>
              </div>

              <div className="bg-orange-50 rounded-2xl p-6 shadow">
                <h3 className="font-bold text-xl mb-3">
                  Follow-up Tests
                </h3>

                <div className="whitespace-pre-wrap">
                  {followUpTests}
                </div>
              </div>

            </div>

            <ReportChatAssistant />
            <ReportHistory />

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

export default ReportAnalyzer;