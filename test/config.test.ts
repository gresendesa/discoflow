import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";
import { buildConfig, loadBuiltConfig, resolvePlaceholders } from "../src/index.js";

describe("configuration build", () => {
  it("resolves placeholders from env values and writes runtime config", async () => {
    const cwd = await mkdtemp(join(tmpdir(), "discoflow-config-"));
    await writeFile(
      join(cwd, "discoflow.yaml"),
      `discord:
  token: \${DISCORD_TOKEN}
  clientId: \${DISCORD_CLIENT_ID}
  guildId: \${DISCORD_GUILD_ID}
  intents:
    - Guilds
application:
  name: Test Bot
  defaultLocale: en
  environment: \${APP_ENV}
  logLevel: info
`,
      "utf8"
    );
    await writeFile(
      join(cwd, "apis.yaml"),
      `apis:
  example:
    baseUrl: https://example.com
    token: \${EXAMPLE_API_TOKEN}
`,
      "utf8"
    );

    const result = await buildConfig({
      cwd,
      write: true,
      env: {
        DISCORD_TOKEN: "token",
        DISCORD_CLIENT_ID: "client",
        DISCORD_GUILD_ID: "guild",
        APP_ENV: "test",
        EXAMPLE_API_TOKEN: "api-token"
      }
    });
    const built = await loadBuiltConfig(cwd);
    const output = await readFile(result.outFile!, "utf8");

    expect(result.config.bot.discord.token).toBe("token");
    expect(built.api.apis.example?.token).toBe("api-token");
    expect(output).toContain("client");
  });

  it("fails fast for missing placeholders", () => {
    expect(() => resolvePlaceholders("${MISSING_SECRET}", {}, "test")).toThrow(
      /MISSING_SECRET/
    );
  });
});
