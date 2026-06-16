import type { BotConfig } from "../config/schema.js";
import { createBotContext } from "./context.js";
import { MiddlewareChainError, RouteNotFoundError } from "./errors.js";
import type { Interaction } from "./interaction.js";
import { createInteraction, type InteractionInput } from "./interaction.js";
import { noopLogger, type Logger } from "./logger.js";
import type { Middleware, Page } from "./definitions.js";
import type { ResponsePayload } from "./response.js";
import { createMemorySender, type Sender } from "./sender.js";
import {
  createMemorySessionStateStore,
  type SessionStateStore
} from "./state.js";

export interface BotAppOptions {
  config?: BotConfig;
  logger?: Logger;
  state?: SessionStateStore;
  sender?: Sender;
}

export interface BotAdapter {
  start(app: BotApp): Promise<void>;
}

export interface BotApp {
  page(page: Page): BotApp;
  middleware(middleware: Middleware): BotApp;
  sender(sender: Sender): BotApp;
  useAdapter(adapter: BotAdapter): BotApp;
  handle(input: Interaction | InteractionInput): Promise<ResponsePayload>;
  start(): Promise<void>;
  inspect(): {
    pages: string[];
    middlewares: string[];
    sender: string;
  };
}

class DefaultBotApp implements BotApp {
  private readonly pages = new Map<string, Page>();
  private readonly middlewares: Middleware[] = [];
  private readonly logger: Logger;
  private readonly state: SessionStateStore;
  private currentSender: Sender;
  private adapter?: BotAdapter;

  constructor(private readonly options: BotAppOptions = {}) {
    this.logger = options.logger ?? noopLogger;
    this.state = options.state ?? createMemorySessionStateStore();
    this.currentSender = options.sender ?? createMemorySender();
  }

  page(page: Page): BotApp {
    this.pages.set(page.route ?? page.name, page);
    return this;
  }

  middleware(middleware: Middleware): BotApp {
    this.middlewares.push(middleware);
    return this;
  }

  sender(sender: Sender): BotApp {
    this.currentSender = sender;
    return this;
  }

  useAdapter(adapter: BotAdapter): BotApp {
    this.adapter = adapter;
    return this;
  }

  async handle(input: Interaction | InteractionInput): Promise<ResponsePayload> {
    const interaction = isInteraction(input) ? input : createInteraction(input);
    const route = interaction.message.route ?? interaction.message.content ?? "home";
    const page = this.pages.get(route);

    if (!page) {
      throw new RouteNotFoundError(route);
    }

    const context = createBotContext({
      interaction,
      config: this.options.config,
      state: this.state,
      logger: this.logger
    });

    const executePage = async (): Promise<ResponsePayload> => {
      const handled = await page.handle(context);
      const data = isPageResult(handled) ? handled.data : handled;
      return page.render(context, data);
    };

    const response = await this.runMiddlewares(context, executePage);
    await this.currentSender.send(response, { route, interaction });
    return response;
  }

  async start(): Promise<void> {
    if (!this.adapter) {
      this.logger.info("discoflow started without adapter");
      return;
    }

    await this.adapter.start(this);
  }

  inspect() {
    return {
      pages: [...this.pages.keys()],
      middlewares: this.middlewares.map((middleware) => middleware.name),
      sender: this.currentSender.name
    };
  }

  private async runMiddlewares(
    context: Parameters<Middleware["onReceive"]>[0],
    executePage: () => Promise<ResponsePayload>
  ): Promise<ResponsePayload> {
    let index = -1;

    const dispatch = async (position: number): Promise<ResponsePayload> => {
      if (position <= index) {
        throw new MiddlewareChainError("Middleware called next() more than once.");
      }

      index = position;
      const middleware = this.middlewares[position];

      if (!middleware) {
        return executePage();
      }

      return middleware.onReceive(context, () => dispatch(position + 1));
    };

    return dispatch(0);
  }
}

function isPageResult(value: unknown): value is { page: string; data: unknown } {
  return Boolean(
    value &&
      typeof value === "object" &&
      "page" in value &&
      "data" in value
  );
}

function isInteraction(value: Interaction | InteractionInput): value is Interaction {
  return Boolean(
    value.id &&
      "type" in value &&
      value.type &&
      "status" in value &&
      value.status &&
      "receivedAt" in value &&
      value.receivedAt
  );
}

export function createBot(options: BotAppOptions = {}): BotApp {
  return new DefaultBotApp(options);
}
