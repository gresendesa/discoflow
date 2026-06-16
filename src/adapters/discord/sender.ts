import { Message } from "discord.js";
import type { Sender } from "../../runtime/index.js";

export class DiscordReplySender implements Sender {
  readonly name = "discord-reply";

  async send(...parameters: Parameters<Sender["send"]>): Promise<void> {
    const [response, context] = parameters;
    const native = context.interaction.native;

    if (!(native instanceof Message)) {
      throw new Error("DiscordReplySender requires a Discord Message native interaction.");
    }

    for (const outgoing of response.messages) {
      await native.reply({
        content: outgoing.content,
        allowedMentions: { parse: [] }
      });
    }
  }
}

export function createDiscordReplySender(): DiscordReplySender {
  return new DiscordReplySender();
}
