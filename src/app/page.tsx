"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import StarField from "@/components/StarField";
import ZodiacPicker from "@/components/ZodiacPicker";
import BirthdayInput from "@/components/BirthdayInput";
import MoonReading from "@/components/MoonReading";
import { ReadingResponse } from "@/types";

const LOADING_MESSAGES = [
  "consulting the void...",
  "the moon is thinking it over...",
  "calculating cosmic consequences...",
  "checking the moon's schedule...",
  "this requires astrology...",
  "one moment, the stars are busy...",
];

type InputMode = "sign" | "birthday";
type AppState = "input" | "loading" | "result";

export default function Home() {
  const [state, setState] = useState<AppState>("input");
  const [inputMode, setInputMode] = useState<InputMode>("sign");
  const [reading, setReading] = useState<ReadingResponse | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);

  async function fetchReading(sign: string) {
    setState("loading");

    // Rotate loading messages
    let msgIndex = 0;
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % LOADING_MESSAGES.length;
      setLoadingMsg(LOADING_MESSAGES[msgIndex]);
    }, 1800);

    try {
      const res = await fetch("/api/reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sign }),
      });
      const data = await res.json();
      setReading(data);
      setState("result");
    } catch {
      setState("input");
    } finally {
      clearInterval(interval);
    }
  }

  function handleReset() {
    setReading(null);
    setState("input");
  }

  return (
    <main className="relative flex-1 flex flex-col items-center justify-center px-5 py-12 overflow-hidden">
      <StarField />

      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            <span className="text-white">What That </span>
            <span className="bg-gradient-to-r from-purple-400 to-amber-300 bg-clip-text text-transparent">
              Moon
            </span>
            <span className="text-white"> Do?</span>
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            your daily lunar damage report
          </p>
        </motion.div>

        {/* Content area */}
        <AnimatePresence mode="wait">
          {state === "input" && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col items-center gap-6"
            >
              {/* Mode toggle */}
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <button
                  onClick={() => setInputMode("sign")}
                  className={`transition-colors cursor-pointer ${
                    inputMode === "sign" ? "text-purple-400" : "hover:text-gray-300"
                  }`}
                >
                  pick your sign
                </button>
                <span className="text-gray-700">|</span>
                <button
                  onClick={() => setInputMode("birthday")}
                  className={`transition-colors cursor-pointer ${
                    inputMode === "birthday" ? "text-purple-400" : "hover:text-gray-300"
                  }`}
                >
                  enter your birthday
                </button>
              </div>

              {inputMode === "sign" ? (
                <ZodiacPicker onSelect={fetchReading} loading={false} />
              ) : (
                <BirthdayInput onSubmit={fetchReading} loading={false} />
              )}
            </motion.div>
          )}

          {state === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-6 py-16"
            >
              {/* Pulsing moon */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-5xl"
              >
                🌙
              </motion.div>

              <p className="text-sm text-gray-400">{loadingMsg}</p>

              {/* Loading dots */}
              <div className="flex gap-1.5">
                <span className="loading-dot w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span className="loading-dot w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span className="loading-dot w-1.5 h-1.5 rounded-full bg-purple-400" />
              </div>
            </motion.div>
          )}

          {state === "result" && reading && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <MoonReading data={reading} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
