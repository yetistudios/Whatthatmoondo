"use client";

import { useState } from "react";

interface ShareButtonProps {
  reading: string;
  sign: string;
}

export default function ShareButton({ reading, sign }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const text = `${sign} moon reading from whatthatmoondo.com:\n\n${reading}`;

    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {
        // User cancelled or share failed, fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard failed silently
    }
  }

  return (
    <button
      onClick={handleShare}
      className="px-6 py-2.5 rounded-full text-sm font-medium
        bg-white/[0.06] border border-white/[0.08]
        hover:bg-white/[0.1] hover:border-purple-500/30
        text-gray-300 hover:text-white
        transition-all duration-200 cursor-pointer"
    >
      {copied ? "copied!" : "share this reading"}
    </button>
  );
}
