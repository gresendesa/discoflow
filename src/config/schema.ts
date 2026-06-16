import { z } from "zod";

export const botConfigSchema = z.object({
  discord: z.object({
    token: z.string().min(1),
    clientId: z.string().min(1),
    guildId: z.string().optional(),
    intents: z.array(z.string().min(1)).min(1)
  }),
  application: z.object({
    name: z.string().min(1),
    defaultLocale: z.string().min(2).default("en"),
    environment: z.string().min(1).default("development"),
    logLevel: z.enum(["debug", "info", "warn", "error"]).default("info")
  })
});

export const apiConfigSchema = z.object({
  apis: z
    .record(
      z.object({
        baseUrl: z.string().url().optional(),
        token: z.string().optional(),
        headers: z.record(z.string()).optional()
      })
    )
    .default({})
});

export const runtimeConfigSchema = z.object({
  bot: botConfigSchema,
  api: apiConfigSchema
});

export type BotConfig = z.infer<typeof botConfigSchema>;
export type ApiConfig = z.infer<typeof apiConfigSchema>;
export type RuntimeConfig = z.infer<typeof runtimeConfigSchema>;
