import { MoonData } from "@/types";

const MOON_SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
];

function getMockMoonData(): MoonData {
  const now = new Date();
  // Approximate lunar cycle: 29.53 days
  const lunarCycle = 29.53;
  const knownNewMoon = new Date("2024-01-11T11:57:00Z").getTime();
  const daysSinceNewMoon = (now.getTime() - knownNewMoon) / (1000 * 60 * 60 * 24);
  const age = daysSinceNewMoon % lunarCycle;
  const illumination = Math.round((1 - Math.cos((age / lunarCycle) * 2 * Math.PI)) / 2 * 100);

  let phase: string;
  if (age < 1.85) phase = "New Moon";
  else if (age < 7.38) phase = "Waxing Crescent";
  else if (age < 9.23) phase = "First Quarter";
  else if (age < 14.76) phase = "Waxing Gibbous";
  else if (age < 16.61) phase = "Full Moon";
  else if (age < 22.14) phase = "Waning Gibbous";
  else if (age < 23.99) phase = "Last Quarter";
  else if (age < 27.68) phase = "Waning Crescent";
  else phase = "New Moon";

  // Approximate moon sign: moon moves ~13.2 degrees/day through the zodiac
  const degreesPerDay = 13.176;
  const totalDegrees = (daysSinceNewMoon * degreesPerDay) % 360;
  const signIndex = Math.floor(totalDegrees / 30) % 12;
  const degree = Math.round(totalDegrees % 30);

  return {
    phase,
    illumination,
    moonSign: MOON_SIGNS[signIndex],
    degree,
    age: Math.round(age * 10) / 10,
  };
}

export async function getMoonData(): Promise<MoonData> {
  // Try FreeAstroAPI first
  try {
    const apiKey = process.env.FREEASTRO_API_KEY;
    if (apiKey) {
      const res = await fetch("https://api.freeastroapi.com/moon", {
        headers: { "X-Api-Key": apiKey },
        next: { revalidate: 21600 }, // Cache for 6 hours
      });
      if (res.ok) {
        const data = await res.json();
        return {
          phase: data.phase?.name || "Unknown",
          illumination: Math.round((data.illumination || 0) * 100),
          moonSign: data.zodiac?.sign || "Unknown",
          degree: Math.round(data.zodiac?.degree || 0),
          age: Math.round((data.age || 0) * 10) / 10,
        };
      }
    }
  } catch {
    // Fall through to mock
  }

  return getMockMoonData();
}
