import { useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";

function FloatingAssistant() {
  const location = useLocation();

  const hiddenRoutes = [
    "/",
    "/login",
    "/register",
    "/report-analyzer",
  ];

  const token = localStorage.getItem("token");

  if (
    !token ||
    hiddenRoutes.includes(location.pathname)
  ) {
    return null;
  }

  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!question.trim()) return;

    const userMessage = {
      type: "user",
      text: question,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentQuestion = question;

    setQuestion("");

    try {
      setLoading(true);

      const reportAnalysis =
        localStorage.getItem(
          "reportAnalysis"
        ) || "";

      const symptomAnalysis =
        localStorage.getItem(
          "symptomAnalysis"
        ) || "";

      const response =
        await api.post(
          "/assistant-chat",
          {
            question:
              currentQuestion,
            report_analysis:
              reportAnalysis,
            symptom_analysis:
              symptomAnalysis,
          }
        );

      const botMessage = {
        type: "bot",
        text: response.data.answer,
      };

      setMessages((prev) => [
        ...prev,
        botMessage,
      ]);
    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text:
            "Unable to process your request.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() =>
            setIsOpen(true)
          }
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-blue-600 text-white shadow-xl hover:scale-110 transition z-50"
        >
          🤖
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[400px] h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col z-50 border">

          <div className="bg-blue-600 text-white p-5 rounded-t-3xl flex justify-between items-center">

            <div>
              <h2 className="font-bold text-lg">
                Health Assistant
              </h2>

              <p className="text-sm opacity-90">
                Ask health questions
              </p>
            </div>

            <button
              onClick={() =>
                setIsOpen(false)
              }
              className="text-xl"
            >
              ×
            </button>

          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {messages.length === 0 && (
              <div className="text-gray-500 text-sm">
                Ask about symptoms,
                reports or general
                health information.
              </div>
            )}

            {messages.map(
              (msg, index) => (
                <div
                  key={index}
                  className={
                    msg.type === "user"
                      ? "flex justify-end"
                      : "flex justify-start"
                  }
                >
                  <div
                    className={
                      msg.type ===
                      "user"
                        ? "bg-blue-600 text-white px-4 py-3 rounded-2xl max-w-[80%]"
                        : "bg-gray-100 px-4 py-3 rounded-2xl max-w-[80%]"
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              )
            )}

            {loading && (
              <div className="bg-gray-100 px-4 py-3 rounded-2xl inline-block">
                AI is thinking...
              </div>
            )}

          </div>

          <div className="border-t p-4 flex gap-2">

            <input
              type="text"
              value={question}
              onChange={(e) =>
                setQuestion(
                  e.target.value
                )
              }
              placeholder="Ask a question..."
              className="flex-1 border rounded-xl px-4 py-3"
            />

            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-5 rounded-xl"
            >
              Send
            </button>

          </div>

        </div>
      )}
    </>
  );
}

export default FloatingAssistant;