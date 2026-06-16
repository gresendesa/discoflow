import type { BotConfig } from "../config/schema.js";
import type { Interaction } from "./interaction.js";
import type { Logger } from "./logger.js";
import { message, type ResponsePayload } from "./response.js";
import type { SessionStateStore } from "./state.js";

export interface PageResult<TData = unknown> {
  page: string;
  data: TData;
}

export interface ResponseBuilder {
  message(content: string, options?: { ephemeral?: boolean }): ResponsePayload;
}

export interface BotContext {
  interaction: Interaction;
  config?: BotConfig;
  state: SessionStateStore;
  logger: Logger;
  page<TData = unknown>(page: string, data: TData): PageResult<TData>;
  response: ResponseBuilder;
}

export function createBotContext(input: {
  interaction: Interaction;
  config?: BotConfig;
  state: SessionStateStore;
  logger: Logger;
}): BotContext {
  return {
    interaction: input.interaction,
    config: input.config,
    state: input.state,
    logger: input.logger,
    page<TData = unknown>(page: string, data: TData): PageResult<TData> {
      return { page, data };
    },
    response: {
      message
    }
  };
}
