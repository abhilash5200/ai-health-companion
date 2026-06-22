import { useEffect, useState } from "react";
import api from "../services/api";

function PredictionHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await api.get("/prediction-history");
      setHistory(response.data.history);
    } catch (error) {
      console.log(error);
      alert("Failed to load history");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Prediction History
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Symptoms</th>
              <th className="border p-3">Predictions</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item, index) => (
              <tr key={index}>
                <td className="border p-3">
                  {item.symptoms?.join(", ")}
                </td>

                <td className="border p-3">
                  {item.predictions?.map((prediction, i) => (
                    <div key={i}>
                      {prediction.disease} ({prediction.confidence}%)
                    </div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PredictionHistory;