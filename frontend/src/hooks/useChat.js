import { useState } from "react";

export default function useChat() {
    const [messages, setMessages] = useState([
        {
            id: 1,
            role: "assistant",
            content:
                "Hi, I’m your EMI assistant. Ask me anything about fees, tenure, or eligibility.",
        },
    ]);

    const [loading, setLoading] = useState(false)

    const sendMessage = async (text) => {
        if (!text.trim()) return

        const userMessage = {
            id: Date.now(),
            role: "user",
            content: text,
        };

        setMessages((prev) => [...prev, userMessage])
        setLoading(true);

        // mocked response for now
        setTimeout(() => {
            const botMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content:
                    "For a ₹50,000 amount at 14% interest over 6 months, I can help calculate your EMI.",
            };

            setMessages((prev) => [...prev, botMessage])
            setLoading(false)
        }, 1000)
    }

    return { messages, loading, sendMessage }
}