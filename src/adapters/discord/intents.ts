import { GatewayIntentBits } from "discord.js";

const INTENTS = GatewayIntentBits as unknown as Record<string, number>;

export function resolveDiscordIntents(names: string[]): number[] {
  return names.map((name) => {
    const value = INTENTS[name];

    if (typeof value !== "number") {
      throw new Error(`Unknown Discord intent "${name}".`);
    }

    return value;
  });
}
