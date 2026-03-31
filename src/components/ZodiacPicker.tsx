"use client";

import { motion } from "framer-motion";
import { ZODIAC_SIGNS } from "@/lib/zodiac";

interface ZodiacPickerProps {
  onSelect: (sign: string) => void;
  loading: boolean;
}

export default function ZodiacPicker({ onSelect, loading }: ZodiacPickerProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-3 gap-3"
      >
        {ZODIAC_SIGNS.map((sign, i) => (
          <motion.button
            key={sign.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading}
            onClick={() => onSelect(sign.name)}
            className="group relative flex flex-col items-center gap-1.5 p-4 rounded-2xl
              bg-white/[0.04] border border-white/[0.06]
              hover:bg-white/[0.08] hover:border-purple-500/30
              active:bg-white/[0.12]
              transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              backdrop-blur-sm cursor-pointer"
          >
            <span className="text-2xl">{sign.symbol}</span>
            <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">
              {sign.name}
            </span>
            <span className="text-[10px] text-gray-500">
              {sign.startMonth}/{sign.startDay} – {sign.endMonth}/{sign.endDay}
            </span>

            {/* Hover glow */}
            <div className="absolute inset-0 rounded-2xl bg-purple-500/0 group-hover:bg-purple-500/5 transition-colors" />
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
