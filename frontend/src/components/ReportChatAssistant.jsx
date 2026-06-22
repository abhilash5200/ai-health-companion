import { useState } from "react";
import api from "../services/api";

function ReportChatAssistant() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([]);

  const askQuestion = async () => {
    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentQuestion = question;

    setQuestion("");

    try {
      setLoading(true);

      const response = await api.post(
        "/chat",
        {
          question: currentQuestion,
        }
      );

      const aiMessage = {
        role: "assistant",
        content: response.data.answer,
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);
    } catch (error) {
      console.log(error);

      alert("Failed to get AI response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-5">
        Ask Questions About This Report
      </h2>

      <div className="space-y-4 max-h-[500px] overflow-y-auto mb-6">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={
              msg.role === "user"
                ? "bg-blue-100 p-4 rounded-xl ml-16"
                : "bg-gray-100 p-4 rounded-xl mr-16"
            }
          >
            <div className="font-semibold mb-2">
              {msg.role === "user"
                ? "You"
                : "AI Assistant"}
            </div>

            <div className="whitespace-pre-wrap">
              {msg.content}
            </div>
          </div>

        ))}

      </div>

      <textarea
        rows="3"
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        placeholder="Ask anything about this report..."
        className="w-full border rounded-xl p-4"
      />

      <button
        onClick={askQuestion}
        className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl"
      >
        Ask AI
      </button>

      {loading && (
        <div className="mt-4">
          AI is thinking...
        </div>
      )}

    </div>
  );
}

export default ReportChatAssistant;