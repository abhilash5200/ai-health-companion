import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import {
  FaHeartbeat,
  FaBrain,
  FaLungs,
  FaNotesMedical,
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

function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const symptomOptions = [
    "Fever",
    "Headache",
    "Fatigue",
    "Hair Fall",
    "Chest Pain",
    "Cough",
    "Anxiety",
    "Dizziness",
    "Weakness",
    "Weight Loss",
    "Back Pain",
    "Nausea",
    "Joint Pain",
    "Shortness of Breath",
    "Stomach Pain",
  ];

  const conditions = extractSection(
    analysis,
    "TOP 3 POSSIBLE CONDITIONS:",
    "SEVERITY:"
  );

  const severity = extractSection(
    analysis,
    "SEVERITY:",
    "RECOMMENDED TESTS:"
  );

  const tests = extractSection(
    analysis,
    "RECOMMENDED TESTS:",
    "LIFESTYLE SUGGESTIONS:"
  );

  const lifestyle = extractSection(
    analysis,
    "LIFESTYLE SUGGESTIONS:",
    "WHEN TO CONSULT A DOCTOR:"
  );

  const doctorAdvice = extractSection(
    analysis,
    "WHEN TO CONSULT A DOCTOR:",
    null
  );

  const predictionLines = conditions
    .split("\n")
    .filter(
      (line) => line.trim() !== ""
    );

  const addSymptom = (symptom) => {
    if (symptoms.includes(symptom))
      return;

    if (symptoms.trim() === "") {
      setSymptoms(symptom);
    } else {
      setSymptoms(
        symptoms + ", " + symptom
      );
    }
  };

  const handleAnalyze = async () => {
    if (!symptoms.trim()) {
      alert("Please enter symptoms");
      return;
    }

    try {
      setLoading(true);

      const finalSymptoms = `
Age: ${age}
Gender: ${gender}

Symptoms:
${symptoms}
`;

      const response =
        await api.post(
          "/ai-symptom-analysis",
          {
            symptoms:
              finalSymptoms,
          }
        );

      setAnalysis(
        response.data.analysis
      );

      localStorage.setItem(
        "symptomAnalysis",
        response.data.analysis
      );
      
    } catch (error) {
      console.log(error);
      alert("Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            AI Symptom Analyzer
          </h1>

          <p className="text-gray-500 mt-2">
            Describe symptoms and
            receive AI-powered
            health insights.
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-5">
            Quick Symptoms
          </h2>

          <div className="flex flex-wrap gap-3 mb-8">

            {symptomOptions.map(
              (symptom) => (
                <button
                  key={symptom}
                  onClick={() =>
                    addSymptom(
                      symptom
                    )
                  }
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
                >
                  {symptom}
                </button>
              )
            )}

          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-6">

            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) =>
                setAge(
                  e.target.value
                )
              }
              className="border rounded-xl p-3"
            />

            <select
              value={gender}
              onChange={(e) =>
                setGender(
                  e.target.value
                )
              }
              className="border rounded-xl p-3"
            >
              <option value="">
                Select Gender
              </option>

              <option value="Male">
                Male
              </option>

              <option value="Female">
                Female
              </option>

              <option value="Other">
                Other
              </option>

            </select>

          </div>

          <textarea
            value={symptoms}
            onChange={(e) =>
              setSymptoms(
                e.target.value
              )
            }
            placeholder="Describe symptoms..."
            className="w-full border rounded-xl p-4 h-40"
          />

          <button
            onClick={handleAnalyze}
            className="mt-5 bg-blue-600 text-white px-8 py-3 rounded-xl"
          >
            Analyze Symptoms
          </button>

        </div>

        {loading && (
          <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">
            AI is analyzing symptoms...
          </div>
        )}

        {analysis && (
          <div className="grid lg:grid-cols-3 gap-6 mt-8">

            <div className="bg-blue-50 p-6 rounded-2xl shadow">

              <FaNotesMedical className="text-4xl text-blue-600 mb-4" />

              <h3 className="font-bold text-xl mb-4">
                Top Predictions
              </h3>

              <div className="space-y-3">

                {predictionLines.map(
                  (
                    item,
                    index
                  ) => (
                    <div
                      key={index}
                      className="bg-white p-3 rounded-lg"
                    >
                      {item}
                    </div>
                  )
                )}

              </div>

            </div>

            <div className="bg-red-50 p-6 rounded-2xl shadow">

              <FaHeartbeat className="text-4xl text-red-600 mb-4" />

              <h3 className="font-bold text-xl mb-4">
                Severity Level
              </h3>

              <p className="text-2xl font-bold">
                {severity}
              </p>

            </div>

            <div className="bg-green-50 p-6 rounded-2xl shadow">

              <FaLungs className="text-4xl text-green-600 mb-4" />

              <h3 className="font-bold text-xl mb-4">
                Recommended Tests
              </h3>

              <div className="whitespace-pre-wrap">
                {tests}
              </div>

            </div>

            <div className="bg-yellow-50 p-6 rounded-2xl shadow">

              <FaBrain className="text-4xl text-yellow-600 mb-4" />

              <h3 className="font-bold text-xl mb-4">
                Lifestyle Suggestions
              </h3>

              <div className="whitespace-pre-wrap">
                {lifestyle}
              </div>

            </div>

            <div className="bg-purple-50 p-6 rounded-2xl shadow lg:col-span-2">

              <h3 className="font-bold text-xl mb-4">
                When To Consult A Doctor
              </h3>

              <div className="whitespace-pre-wrap">
                {doctorAdvice}
              </div>

            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

export default SymptomChecker;