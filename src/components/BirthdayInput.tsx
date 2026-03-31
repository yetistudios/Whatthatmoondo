"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getZodiacSign, getSignInfo } from "@/lib/zodiac";

interface BirthdayInputProps {
  onSubmit: (sign: string) => void;
  loading: boolean;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function BirthdayInput({ onSubmit, loading }: BirthdayInputProps) {
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");

  const resolvedSign = month && day
    ? getZodiacSign(parseInt(month), parseInt(day))
    : null;
  const signInfo = resolvedSign ? getSignInfo(resolvedSign) : null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (resolvedSign) {
      onSubmit(resolvedSign);
    }
  }

  const maxDays = month ? new Date(2024, parseInt(month), 0).getDate() : 31;

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="w-full max-w-xs mx-auto flex flex-col items-center gap-5"
    >
      <div className="flex gap-3 w-full">
        <select
          value={month}
          onChange={(e) => { setMonth(e.target.value); setDay(""); }}
          className="flex-1 bg-white/[0.06] border border-white/[0.1] rounded-xl px-3 py-3
            text-sm text-gray-200 appearance-none cursor-pointer
            focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/25
            transition-all"
        >
          <option value="" className="bg-[#0a0a1a]">Month</option>
          {MONTHS.map((m, i) => (
            <option key={m} value={i + 1} className="bg-[#0a0a1a]">{m}</option>
          ))}
        </select>

        <select
          value={day}
          onChange={(e) => setDay(e.target.value)}
          disabled={!month}
          className="w-20 bg-white/[0.06] border border-white/[0.1] rounded-xl px-3 py-3
            text-sm text-gray-200 appearance-none cursor-pointer
            focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/25
            transition-all disabled:opacity-40"
        >
          <option value="" className="bg-[#0a0a1a]">Day</option>
          {Array.from({ length: maxDays }, (_, i) => (
            <option key={i + 1} value={i + 1} className="bg-[#0a0a1a]">{i + 1}</option>
          ))}
        </select>
      </div>

      {signInfo && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-gray-400"
        >
          {signInfo.symbol} That makes you a <span className="text-purple-300 font-medium">{signInfo.name}</span>
        </motion.p>
      )}

      <motion.button
        type="submit"
        disabled={!resolvedSign || loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3.5 rounded-2xl font-medium text-sm
          bg-gradient-to-r from-purple-600 to-purple-500
          hover:from-purple-500 hover:to-purple-400
          disabled:opacity-40 disabled:cursor-not-allowed
          text-white shadow-lg shadow-purple-500/20
          transition-all duration-200 cursor-pointer"
      >
        {loading ? "asking the moon..." : "what's the moon doing to me?"}
      </motion.button>
    </motion.form>
  );
}
