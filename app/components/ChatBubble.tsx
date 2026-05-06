"use client";

import { motion } from "framer-motion";
import { ChatMessage } from "@/lib/types";

interface ChatBubbleProps {
  message: ChatMessage;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bubble ${isUser ? "bubble-user" : "bubble-assistant"}`}
    >
      <p className="leading-relaxed">{message.content}</p>
      
      {message.quickReplies && message.quickReplies.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {message.quickReplies.map((reply, idx) => (
            <button
              key={idx}
              className="quick-reply"
              onClick={() => {}}
            >
              {reply}
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
}