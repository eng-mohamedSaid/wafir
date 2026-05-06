"use client";

import { motion } from "framer-motion";

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = "وفّر بيفكّر..." }: LoadingStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center gap-2 p-4 text-gray-600"
    >
      <div className="flex gap-1">
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}
          className="w-2 h-2 bg-[#1A7A4A] rounded-full"
        />
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
          className="w-2 h-2 bg-[#1A7A4A] rounded-full"
        />
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
          className="w-2 h-2 bg-[#1A7A4A] rounded-full"
        />
      </div>
      <span className="text-sm">{message}</span>
    </motion.div>
  );
}