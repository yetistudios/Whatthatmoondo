import { MoonData } from "@/types";
import { SYSTEM_PROMPT } from "./prompt";

const MOCK_READINGS: Record<string, string> = {
  default: `The moon is full and loud, and your sign is standing directly in the emotional splash zone. Think of it as the cosmic equivalent of 47 unread emails on a Monday — survivable, but you're going to need a strategy. Your instincts are sharp right now, even if your patience isn't.

Tonight's prescription: fancy grocery store sushi, something you've already watched four times, and two hours of total brain silence. The moon will move on. You should too. 🌙`,
};

function buildUserMessage(moonData: MoonData, sign: string): string {
  return `The moon is currently a ${moonData.phase} at ${moonData.illumination}% illumination, in ${moonData.moonSign} at ${moonData.degree} degrees. Moon age: ${moonData.age} days.

Give a moon reading for a ${sign}.`;
}

export async function generateReading(moonData: MoonData, sign: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    // Mock mode — return a fun placeholder
    return MOCK_READINGS.default;
  }

  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  const client = new Anthropic({ apiKey });

  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 400,
    system: SYSTEM_PROMPT,
    messages: [
      { role: "user", content: buildUserMessage(moonData, sign) },
    ],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  return textBlock?.text || MOCK_READINGS.default;
}
