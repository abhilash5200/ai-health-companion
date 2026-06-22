import { useState, useRef, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

function MedicalChatbot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const suggestions = [
    "What causes anemia?",
    "What foods improve iron levels?",
    "How can I improve immunity?",
    "What is Vitamin D deficiency?",
    "How much water should I drink daily?",
  ];

  const handleAsk = async (
    customQuestion = null
  ) => {
    const finalQuestion =
      customQuestion || question;

    if (!finalQuestion.trim()) return;

    const userMessage = {
      type: "user",
      text: finalQuestion,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setQuestion("");

    try {
      setLoading(true);

      const response =
        await api.post("/chat", {
          question: finalQuestion,
        });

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
            "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">

          <h1 className="text-4xl font-bold">
            AI Health Assistant
          </h1>

          <p className="text-gray-500 mt-2">
            Ask health-related questions
            and receive AI-powered
            educational guidance.
          </p>

        </div>

        {messages.length === 0 && (

          <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">

            <h2 className="text-2xl font-bold mb-5">
              Suggested Questions
            </h2>

            <div className="flex flex-wrap gap-3">

              {suggestions.map(
                (item, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      handleAsk(item)
                    }
                    className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
                  >
                    {item}
                  </button>
                )
              )}

            </div>

          </div>

        )}

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="h-[500px] overflow-y-auto space-y-4">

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
                      msg.type === "user"
                        ? "bg-blue-600 text-white p-4 rounded-2xl max-w-[70%]"
                        : "bg-gray-100 p-4 rounded-2xl max-w-[70%]"
                    }
                  >
                    <div className="whitespace-pre-wrap">
                      {msg.text}
                    </div>
                  </div>

                </div>

              )
            )}

            {loading && (

              <div className="bg-gray-100 p-4 rounded-2xl inline-block">
                AI is typing...
              </div>

            )}

            <div ref={chatEndRef} />

          </div>

          <div className="flex gap-3 mt-6">

            <input
              type="text"
              value={question}
              onChange={(e) =>
                setQuestion(
                  e.target.value
                )
              }
              placeholder="Ask a medical question..."
              className="flex-1 border rounded-xl p-4"
            />

            <button
              onClick={() =>
                handleAsk()
              }
              className="bg-blue-600 text-white px-8 rounded-xl"
            >
              Send
            </button>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default MedicalChatbot;