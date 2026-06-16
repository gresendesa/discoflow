export class DiscoflowError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DiscoflowError";
  }
}

export class RouteNotFoundError extends DiscoflowError {
  constructor(route: string) {
    super(`No page registered for route "${route}".`);
    this.name = "RouteNotFoundError";
  }
}

export class MiddlewareChainError extends DiscoflowError {
  constructor(message: string) {
    super(message);
    this.name = "MiddlewareChainError";
  }
}
