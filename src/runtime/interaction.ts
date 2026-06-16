export type InteractionType =
  | "message"
  | "reaction"
  | "component"
  | "modal"
  | "command"
  | "event";

export type InteractionStatus = "received" | "handled" | "blocked" | "failed";

export interface IncomingMessage {
  id: string;
  content?: string;
  route?: string;
  userId?: string;
  channelId?: string;
  guildId?: string;
  metadata?: Record<string, unknown>;
}

export interface Interaction<TNative = unknown> {
  id: string;
  type: InteractionType;
  status: InteractionStatus;
  message: IncomingMessage;
  native?: TNative;
  receivedAt: Date;
}

export interface InteractionInput<TNative = unknown> {
  id?: string;
  type?: InteractionType;
  status?: InteractionStatus;
  message: IncomingMessage;
  native?: TNative;
  receivedAt?: Date;
}

export function createInteraction<TNative = unknown>(
  input: InteractionInput<TNative>
): Interaction<TNative> {
  return {
    id: input.id ?? input.message.id,
    type: input.type ?? "message",
    status: input.status ?? "received",
    message: input.message,
    native: input.native,
    receivedAt: input.receivedAt ?? new Date()
  };
}
