export interface OutgoingMessage {
  content: string;
  ephemeral?: boolean;
  metadata?: Record<string, unknown>;
}

export interface ResponsePayload {
  messages: OutgoingMessage[];
  metadata?: Record<string, unknown>;
}

export function message(
  content: string,
  options: Omit<OutgoingMessage, "content"> = {}
): ResponsePayload {
  return {
    messages: [{ content, ...options }]
  };
}

export function emptyResponse(): ResponsePayload {
  return { messages: [] };
}
