# Public API Contracts

```yaml
section: docs.new.public-api-contracts
title: Public API Contracts
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, api, contracts, typescript]
```

The public API should be small, typed, and stable. Application code should use framework contracts, not raw Discord classes.

[@ref: Component model](component-model.md#docs.new.component-model)
[@ref: Runtime lifecycle](runtime-lifecycle.md#docs.new.runtime-lifecycle)

## Core Types

```yaml
section: docs.new.public-api-contracts.core-types
title: Core Types
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [types, contracts]
```

Required public types:

* `BotApp`: configured runtime application.
* `BotConfig`: validated runtime configuration.
* `Interaction`: framework-level interaction model.
* `InteractionType`: message, reaction, component, modal, command, and future adapter event types.
* `InteractionStatus`: independent lifecycle markers.
* `IncomingMessage`: normalized inbound communication.
* `OutgoingMessage`: normalized outbound communication.
* `ResponsePayload`: transport-neutral response description.
* `Middleware`: receive/send pipeline interface.
* `Page`: route target that includes controller behavior and view construction.
* `Sender`: delivery strategy interface.
* `ApiClient`: external integration base contract.
* `Routine`: reusable domain service contract.

## Stability Rule

```yaml
section: docs.new.public-api-contracts.stability-rule
title: Stability Rule
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [stability, compatibility]
```

The package should treat public exported types as semver-governed contracts.

Breaking changes include:

* removing public fields or methods
* changing required component method signatures
* changing generated project structure in a way that breaks existing projects
* exposing a raw Discord type where a framework type was promised
* changing lifecycle ordering without a migration path

Non-breaking internal changes include:

* swapping Discord adapter implementation details
* updating `discord.js` usage behind the adapter
* adding optional fields or helpers
* adding new generators without changing existing generator output contracts

## Example Shape

```yaml
section: docs.new.public-api-contracts.example-shape
title: Example Shape
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [typescript, example]
```

Representative API shape:

```ts
import { createBot, definePage, defineMiddleware } from "<package-name>";

const home = definePage({
  name: "home",
  async handle(ctx) {
    return ctx.page("home", { greeting: "Hello" });
  },
  render(ctx, data) {
    return ctx.response.message(data.greeting);
  },
});

const audit = defineMiddleware({
  name: "audit",
  async onReceive(ctx, next) {
    ctx.logger.info("interaction received", { type: ctx.interaction.type });
    return next();
  },
});

createBot()
  .page(home)
  .middleware(audit)
  .start();
```

This is a specification sketch, not a final implementation mandate.
