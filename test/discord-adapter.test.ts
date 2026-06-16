import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import {
  defaultDiscordRouteResolver,
  messageToInteraction,
  resolveDiscordIntents
} from "../src/adapters/discord/index.js";

describe("discord adapter", () => {
  it("maps Discord message-like objects to stable interactions", () => {
    const message = {
      id: "123",
      content: "home hello",
      channelId: "channel",
      guildId: "guild",
      author: {
        id: "user",
        bot: false
      }
    };

    const interaction = messageToInteraction(message as never);

    expect(interaction.id).toBe("123");
    expect(interaction.message.route).toBe("home");
    expect(interaction.message.userId).toBe("user");
    expect(interaction.native).toBe(message);
  });

  it("resolves configured Discord intents by name", () => {
    expect(resolveDiscordIntents(["Guilds", "GuildMessages"])).toHaveLength(2);
    expect(() => resolveDiscordIntents(["DefinitelyMissing"])).toThrow(
      /DefinitelyMissing/
    );
  });

  it("keeps direct discord.js imports isolated inside the Discord adapter", async () => {
    const files = await listTsFiles(join(process.cwd(), "src"));
    const offenders: string[] = [];

    for (const file of files) {
      const content = await readFile(file, "utf8");
      const relativePath = relative(process.cwd(), file);

      if (
        content.includes('"discord.js"') &&
        !relativePath.startsWith("src/adapters/discord/")
      ) {
        offenders.push(relativePath);
      }
    }

    expect(offenders).toEqual([]);
  });

  it("uses the first message token as the default route", () => {
    const route = defaultDiscordRouteResolver({
      content: "support ticket"
    } as never);

    expect(route).toBe("support");
  });
});

async function listTsFiles(root: string): Promise<string[]> {
  const entries = await readdir(root, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const path = join(root, entry.name);

      if (entry.isDirectory()) {
        return listTsFiles(path);
      }

      if (entry.isFile() && path.endsWith(".ts")) {
        return [path];
      }

      return [];
    })
  );

  return files.flat();
}
