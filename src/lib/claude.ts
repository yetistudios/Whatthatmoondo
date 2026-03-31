import { MoonData } from "@/types";
import { SYSTEM_PROMPT } from "./prompt";

const MOCK_READINGS: Record<string, string> = {
  default: `Okay so the moon is literally throwing a tantrum in the sky right now and your sign is catching ALL the stray cosmic energy. Mercury is in Gatorade, Venus is wearing Crocs, and your emotional support planet just left you on read. This is not a drill — this is the universe telling you to cancel plans and become one with your couch.

Your assignment tonight: order something unhinged on DoorDash, put your phone on airplane mode, and talk to your houseplants about your feelings. They get it. They've been photosynthesizing through worse. You're literally glowing even when the stars are being dramatic — never forget that, bestie. 🌙✨`,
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
    model: "claude-haiku-4-5-20241022",
    max_tokens: 400,
    system: SYSTEM_PROMPT,
    messages: [
      { role: "user", content: buildUserMessage(moonData, sign) },
    ],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  return textBlock?.text || MOCK_READINGS.default;
}
