"use client";

import { motion } from "framer-motion";
import { ReadingResponse } from "@/types";
import MoonVisual from "./MoonVisual";
import ShareButton from "./ShareButton";
import { getSignInfo } from "@/lib/zodiac";

interface MoonReadingProps {
  data: ReadingResponse;
  onReset: () => void;
}

export default function MoonReading({ data, onReset }: MoonReadingProps) {
  const signInfo = getSignInfo(data.sign);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md mx-auto flex flex-col items-center gap-8"
    >
      {/* Moon visual */}
      <MoonVisual moonData={data.moonData} />

      {/* Sign header */}
      <div className="text-center">
        <span className="text-3xl">{signInfo?.symbol}</span>
        <h2 className="text-lg font-semibold text-white mt-1">{data.sign}</h2>
      </div>

      {/* Reading card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full p-6 rounded-3xl
          bg-white/[0.04] border border-white/[0.06]
          backdrop-blur-sm"
      >
        <p className="text-sm leading-relaxed text-gray-200 whitespace-pre-line">
          {data.reading}
        </p>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col items-center gap-3 w-full"
      >
        <ShareButton reading={data.reading} sign={data.sign} />

        <button
          onClick={onReset}
          className="text-sm text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
        >
          try another sign
        </button>
      </motion.div>
    </motion.div>
  );
}
