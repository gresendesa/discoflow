import type { ResponsePayload } from "./response.js";
import type { Interaction } from "./interaction.js";

export interface SendContext {
  route: string;
  interaction: Interaction;
}

export interface Sender {
  name: string;
  send(response: ResponsePayload, context: SendContext): Promise<void>;
}

export class MemorySender implements Sender {
  readonly name = "memory";
  readonly sent: Array<{ response: ResponsePayload; context: SendContext }> = [];

  async send(response: ResponsePayload, context: SendContext): Promise<void> {
    this.sent.push({ response, context });
  }
}

export function createMemorySender(): MemorySender {
  return new MemorySender();
}
