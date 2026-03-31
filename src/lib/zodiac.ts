import { ZodiacSignInfo } from "@/types";

export const ZODIAC_SIGNS: ZodiacSignInfo[] = [
  { name: "Aries", symbol: "♈", emoji: "🐏", element: "Fire", startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
  { name: "Taurus", symbol: "♉", emoji: "🐂", element: "Earth", startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
  { name: "Gemini", symbol: "♊", emoji: "👯", element: "Air", startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
  { name: "Cancer", symbol: "♋", emoji: "🦀", element: "Water", startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
  { name: "Leo", symbol: "♌", emoji: "🦁", element: "Fire", startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
  { name: "Virgo", symbol: "♍", emoji: "🌾", element: "Earth", startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
  { name: "Libra", symbol: "♎", emoji: "⚖️", element: "Air", startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
  { name: "Scorpio", symbol: "♏", emoji: "🦂", element: "Water", startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
  { name: "Sagittarius", symbol: "♐", emoji: "🏹", element: "Fire", startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 },
  { name: "Capricorn", symbol: "♑", emoji: "🐐", element: "Earth", startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
  { name: "Aquarius", symbol: "♒", emoji: "🏺", element: "Air", startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
  { name: "Pisces", symbol: "♓", emoji: "🐟", element: "Water", startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
];

export function getZodiacSign(month: number, day: number): string {
  for (const sign of ZODIAC_SIGNS) {
    if (sign.name === "Capricorn") {
      if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return sign.name;
    } else {
      if (
        (month === sign.startMonth && day >= sign.startDay) ||
        (month === sign.endMonth && day <= sign.endDay)
      ) {
        return sign.name;
      }
    }
  }
  return "Aries";
}

export function getSignInfo(name: string): ZodiacSignInfo | undefined {
  return ZODIAC_SIGNS.find((s) => s.name.toLowerCase() === name.toLowerCase());
}
