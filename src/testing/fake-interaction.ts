import { createInteraction, type InteractionInput } from "../runtime/interaction.js";

export function fakeInteraction(
  route: string,
  overrides: Partial<InteractionInput> = {}
) {
  return createInteraction({
    id: overrides.id,
    type: overrides.type,
    status: overrides.status,
    native: overrides.native,
    receivedAt: overrides.receivedAt,
    message: {
      id: overrides.message?.id ?? `fake-${route}`,
      route,
      content: overrides.message?.content ?? route,
      userId: overrides.message?.userId ?? "test-user",
      channelId: overrides.message?.channelId ?? "test-channel",
      guildId: overrides.message?.guildId,
      metadata: overrides.message?.metadata
    }
  });
}
