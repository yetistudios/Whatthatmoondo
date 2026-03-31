import { NextRequest, NextResponse } from "next/server";
import { getMoonData } from "@/lib/moon";
import { generateReading } from "@/lib/claude";
import { getCachedReading, setCachedReading } from "@/lib/cache";
import { getZodiacSign, ZODIAC_SIGNS } from "@/lib/zodiac";
import { ReadingResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    let sign: string;

    if (body.sign) {
      sign = body.sign;
    } else if (body.birthday) {
      const date = new Date(body.birthday);
      sign = getZodiacSign(date.getMonth() + 1, date.getDate());
    } else {
      return NextResponse.json({ error: "Provide a sign or birthday" }, { status: 400 });
    }

    // Validate the sign
    const validSign = ZODIAC_SIGNS.find(
      (s) => s.name.toLowerCase() === sign.toLowerCase()
    );
    if (!validSign) {
      return NextResponse.json({ error: "Invalid zodiac sign" }, { status: 400 });
    }
    sign = validSign.name;

    // Check cache
    const cached = getCachedReading(sign);
    if (cached) {
      return NextResponse.json(cached);
    }

    // Fetch moon data and generate reading
    const moonData = await getMoonData();
    const reading = await generateReading(moonData, sign);

    const response: ReadingResponse = {
      reading,
      moonData,
      sign,
      generatedAt: new Date().toISOString(),
    };

    setCachedReading(sign, response);

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { error: "The cosmos are temporarily unavailable. Try again." },
      { status: 500 }
    );
  }
}
