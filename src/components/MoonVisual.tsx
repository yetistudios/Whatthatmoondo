"use client";

import { motion } from "framer-motion";
import { MoonData } from "@/types";

interface MoonVisualProps {
  moonData: MoonData;
}

export default function MoonVisual({ moonData }: MoonVisualProps) {
  // Calculate the shadow position based on illumination and phase
  const illumination = moonData.illumination / 100;
  const isWaxing = moonData.phase.toLowerCase().includes("waxing") || moonData.phase === "First Quarter";
  const isWaning = moonData.phase.toLowerCase().includes("waning") || moonData.phase === "Last Quarter";
  const isNew = moonData.phase === "New Moon";
  const isFull = moonData.phase === "Full Moon";

  // For the crescent/gibbous effect, we use an ellipse overlay
  // The rx of the inner ellipse controls how much is lit
  let shadowDirection: "left" | "right" = isWaxing ? "left" : "right";
  if (isFull) shadowDirection = "left"; // doesn't matter, no shadow

  // Calculate the inner ellipse rx for the terminator line
  const rx = Math.abs(illumination * 2 - 1) * 50;
  const isGibbous = illumination > 0.5;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative mx-auto"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-xl scale-125" />

      <svg width="120" height="120" viewBox="0 0 100 100" className="relative z-10">
        <defs>
          <radialGradient id="moonGradient" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#f5f0e8" />
            <stop offset="100%" stopColor="#d4c5a9" />
          </radialGradient>
          <clipPath id="moonClip">
            <circle cx="50" cy="50" r="45" />
          </clipPath>
        </defs>

        {/* Moon base */}
        <circle cx="50" cy="50" r="45" fill="url(#moonGradient)" />

        {/* Shadow overlay */}
        {!isFull && (
          <g clipPath="url(#moonClip)">
            {isNew ? (
              <circle cx="50" cy="50" r="45" fill="#0a0a1a" opacity="0.9" />
            ) : (
              <path
                d={
                  shadowDirection === "right"
                    ? isGibbous
                      ? `M50,5 A45,45 0 0,1 50,95 A${rx},45 0 0,0 50,5`
                      : `M50,5 A45,45 0 0,1 50,95 A${rx},45 0 0,1 50,5`
                    : isGibbous
                      ? `M50,5 A45,45 0 0,0 50,95 A${rx},45 0 0,1 50,5`
                      : `M50,5 A45,45 0 0,0 50,95 A${rx},45 0 0,0 50,5`
                }
                fill="#0a0a1a"
                opacity="0.85"
              />
            )}
          </g>
        )}

        {/* Subtle craters */}
        <circle cx="35" cy="40" r="4" fill="#c9b896" opacity="0.3" />
        <circle cx="60" cy="55" r="3" fill="#c9b896" opacity="0.25" />
        <circle cx="45" cy="65" r="2.5" fill="#c9b896" opacity="0.2" />
      </svg>

      {/* Phase label */}
      <div className="text-center mt-3">
        <p className="text-sm font-medium text-purple-300">{moonData.phase}</p>
        <p className="text-xs text-gray-400 mt-0.5">
          Moon in {moonData.moonSign} · {moonData.illumination}% lit
        </p>
      </div>
    </motion.div>
  );
}
