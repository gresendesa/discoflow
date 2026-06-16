import { describe, expect, it } from "vitest";
import {
  createBot,
  createMemorySender,
  defineMiddleware,
  definePage,
  fakeInteraction
} from "../src/index.js";

describe("runtime", () => {
  it("routes fake interactions through middleware to a page", async () => {
    const events: string[] = [];
    const sender = createMemorySender();
    const page = definePage({
      name: "home",
      async handle(ctx) {
        events.push(`handle:${ctx.interaction.id}`);
        return ctx.page("home", { greeting: "hello" });
      },
      render(ctx, data) {
        events.push("render");
        return ctx.response.message(data.greeting);
      }
    });
    const middleware = defineMiddleware({
      name: "audit",
      async onReceive(_ctx, next) {
        events.push("before");
        const response = await next();
        events.push("after");
        return response;
      }
    });

    const response = await createBot()
      .sender(sender)
      .middleware(middleware)
      .page(page)
      .handle(fakeInteraction("home"));

    expect(response.messages[0]?.content).toBe("hello");
    expect(events).toEqual(["before", "handle:fake-home", "render", "after"]);
    expect(sender.sent).toHaveLength(1);
  });
});
