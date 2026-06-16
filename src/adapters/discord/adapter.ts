import { Client, Events, Partials, type ClientOptions, type Message } from "discord.js";
import type { BotConfig } from "../../config/index.js";
import type { BotAdapter, BotApp, Logger } from "../../runtime/index.js";
import { noopLogger } from "../../runtime/index.js";
import { resolveDiscordIntents } from "./intents.js";
import {
  defaultDiscordRouteResolver,
  messageToInteraction,
  type DiscordRouteResolver
} from "./mapper.js";
import { createDiscordReplySender } from "./sender.js";

export interface DiscordAdapterOptions {
  config: BotConfig;
  client?: Client;
  clientOptions?: Partial<ClientOptions>;
  logger?: Logger;
  routeResolver?: DiscordRouteResolver;
}

export class DiscordAdapter implements BotAdapter {
  readonly client: Client;
  private readonly logger: Logger;
  private readonly routeResolver: DiscordRouteResolver;

  constructor(private readonly options: DiscordAdapterOptions) {
    this.logger = options.logger ?? noopLogger;
    this.routeResolver = options.routeResolver ?? defaultDiscordRouteResolver;
    this.client =
      options.client ??
      new Client({
        intents: resolveDiscordIntents(options.config.discord.intents),
        partials: [Partials.Channel, Partials.Message, Partials.Reaction],
        ...options.clientOptions
      });
  }

  async start(app: BotApp): Promise<void> {
    app.sender(createDiscordReplySender());

    this.client.once(Events.ClientReady, (client) => {
      this.logger.info("discord adapter ready", {
        userId: client.user.id,
        username: client.user.username
      });
    });

    this.client.on(Events.MessageCreate, async (message: Message) => {
      if (message.author?.bot) {
        return;
      }

      await app.handle(messageToInteraction(message, this.routeResolver));
    });

    await this.client.login(this.options.config.discord.token);
  }
}

export function createDiscordAdapter(options: DiscordAdapterOptions): DiscordAdapter {
  return new DiscordAdapter(options);
}
