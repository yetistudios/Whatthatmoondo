import { ReadingResponse } from "@/types";

// In-memory cache for development. In production, swap for Vercel KV.
const cache = new Map<string, ReadingResponse>();

function getCacheKey(sign: string): string {
  const today = new Date().toISOString().split("T")[0];
  return `${today}:${sign.toLowerCase()}`;
}

export function getCachedReading(sign: string): ReadingResponse | null {
  const key = getCacheKey(sign);
  return cache.get(key) || null;
}

export function setCachedReading(sign: string, reading: ReadingResponse): void {
  const key = getCacheKey(sign);
  cache.set(key, reading);

  // Clean up old entries (anything not from today)
  const todayPrefix = new Date().toISOString().split("T")[0];
  for (const k of cache.keys()) {
    if (!k.startsWith(todayPrefix)) {
      cache.delete(k);
    }
  }
}
