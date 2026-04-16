import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import {
  SUGGESTION_CHIPS,
  INITIAL_ASSISTANT_MESSAGE,
  MOCK_REPLIES,
  BILL_AMOUNT,
  INTEREST_RATE,
} from "../util/constants";
import { ChatRole, FeedbackType } from "../util/enums";

export default function ChatPanel({ selectedTenure, currentEmi }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: ChatRole.ASSISTANT,
      text: INITIAL_ASSISTANT_MESSAGE,
      feedback: null,
    },
  ]);

  const getMockReply = (query) => {
    const lower = query.toLowerCase();

    if (lower.includes("interest")) {
      return MOCK_REPLIES.INTEREST;
    }

    if (lower.includes("foreclose")) {
      return MOCK_REPLIES.FORECLOSE;
    }

    if (lower.includes("fee")) {
      return MOCK_REPLIES.FEE;
    }

    return `For ${selectedTenure} months, your EMI is ₹${currentEmi.toLocaleString(
      "en-IN"
    )}/month.`;
  };

  const sendMessage = async (text = input) => {
    if (!text.trim() || loading) return;

    const userMessage = {
      id: Date.now(),
      role: ChatRole.USER,
      text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        role: ChatRole.ASSISTANT,
        text: getMockReply(text),
        feedback: null,
      };

      setMessages((prev) => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  const setFeedback = (id, type) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, feedback: type } : msg))
    );
  };

  return (
    <>
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white rounded-full w-16 h-16 shadow-2xl flex items-center justify-center hover:scale-110"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {chatOpen && (
        <div className="fixed bottom-6 right-6 w-[380px] h-[560px] bg-[#181818] border border-gray-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300 z-50">
          <div className="p-4 border-b border-gray-800 flex justify-between items-center">
            <div>
              <p className="font-semibold">EMI Assistant</p>
              <p className="text-xs text-green-400">Online</p>
            </div>

            <button
              onClick={() => setChatOpen(false)}
              className="hover:bg-gray-800 p-2 rounded-xl transition"
            >
              <X size={18} />
            </button>
          </div>

          <div className="px-4 py-2 text-xs text-gray-400 border-b border-gray-800 flex gap-3">
            <span>{BILL_AMOUNT} bill</span>
            <span>{selectedTenure} months</span>
            <span>{INTEREST_RATE}</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === ChatRole.USER ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === ChatRole.USER
                      ? "bg-blue-600 text-white"
                      : "bg-[#222] text-gray-100 border border-gray-700"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.role === ChatRole.ASSISTANT && (
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => setFeedback(msg.id, FeedbackType.UP)}
                      className={`px-2 py-1 rounded-full border text-xs ${
                        msg.feedback === FeedbackType.UP
                          ? "bg-green-600 border-green-500"
                          : "border-gray-700"
                      }`}
                    >
                      👍
                    </button>

                    <button
                      onClick={() => setFeedback(msg.id, FeedbackType.DOWN)}
                      className={`px-2 py-1 rounded-full border text-xs ${
                        msg.feedback === FeedbackType.DOWN
                          ? "bg-red-600 border-red-500"
                          : "border-gray-700"
                      }`}
                    >
                      👎
                    </button>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="text-sm text-gray-400 animate-pulse">
                Typing...
              </div>
            )}
          </div>

          <div className="px-4 py-2 flex flex-wrap gap-2 border-t border-gray-800">
            {SUGGESTION_CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                className="text-xs border border-gray-700 rounded-full px-3 py-1 hover:border-blue-500 transition"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="p-3 border-t border-gray-800 flex gap-2">
            <textarea
              rows={1}
              className="flex-1 bg-[#222] border border-gray-700 rounded-xl p-3 text-sm resize-none outline-none focus:border-blue-500"
              placeholder="Ask about your EMI..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              onClick={() => sendMessage()}
              className="bg-blue-600 hover:bg-blue-700 transition px-4 rounded-xl flex items-center justify-center"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
