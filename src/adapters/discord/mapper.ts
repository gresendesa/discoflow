import { Message } from "discord.js";
import { createInteraction, type Interaction } from "../../runtime/index.js";

export interface DiscordRouteResolver {
  (message: Message): string | undefined;
}

export function messageToInteraction(
  message: Message,
  resolveRoute: DiscordRouteResolver = defaultDiscordRouteResolver
): Interaction<Message> {
  return createInteraction({
    id: message.id,
    type: "message",
    native: message,
    message: {
      id: message.id,
      content: message.content,
      route: resolveRoute(message),
      userId: message.author?.id,
      channelId: message.channelId,
      guildId: message.guildId ?? undefined,
      metadata: {
        authorIsBot: Boolean(message.author?.bot)
      }
    }
  });
}

export function defaultDiscordRouteResolver(message: Message): string | undefined {
  const content = message.content.trim();

  if (!content) {
    return undefined;
  }

  return content.split(/\s+/)[0];
}
