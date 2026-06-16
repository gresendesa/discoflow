import type { BotContext, PageResult } from "./context.js";
import type { ResponsePayload } from "./response.js";

export type Next = () => Promise<ResponsePayload>;

export interface Middleware {
  name: string;
  onReceive(context: BotContext, next: Next): Promise<ResponsePayload>;
}

export interface Page<TData = unknown> {
  name: string;
  route?: string;
  handle(context: BotContext): Promise<PageResult<TData> | TData>;
  render(context: BotContext, data: TData): ResponsePayload | Promise<ResponsePayload>;
}

export interface ApiClient {
  name: string;
}

export interface Routine {
  name: string;
  run(context: BotContext): Promise<void>;
}

export function defineMiddleware(middleware: Middleware): Middleware {
  return middleware;
}

export function definePage<TData = unknown>(page: Page<TData>): Page<TData> {
  return page;
}
