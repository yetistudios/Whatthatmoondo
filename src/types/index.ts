export interface MoonData {
  phase: string;
  illumination: number;
  moonSign: string;
  degree: number;
  age: number;
}

export interface ZodiacSignInfo {
  name: string;
  symbol: string;
  emoji: string;
  element: "Fire" | "Earth" | "Air" | "Water";
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
}

export interface ReadingResponse {
  reading: string;
  moonData: MoonData;
  sign: string;
  generatedAt: string;
}
