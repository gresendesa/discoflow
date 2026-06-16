# Overview

```yaml
section: docs.overview
title: Overview
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, overview, seller, product]
```

The repository is using the functional JavaScript bot in `seller/` as the discovery source for a future reusable npm package.

The future package must be written rigorously in TypeScript and expose a stable application API over Discord bot development. Discord API and `discord.js` changes should be absorbed inside adapters whenever possible, while application projects keep coding against framework-level contracts.

The first documentation sprint records how `seller/` works today and extracts package boundaries from it.

[@ref: Seller startup](seller-startup.md#docs.seller-startup)
[@ref: Interaction lifecycle](interaction-lifecycle.md#docs.interaction-lifecycle)
[@ref: TypeScript contract](typescript-contract.md#docs.typescript-contract)

## Current Source

```yaml
section: docs.overview.current-source
title: Current Source
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [seller, source]
```

The current bot is a CommonJS Node.js application. The root entrypoint is `seller/index.js`.

Important source areas:

* `seller/app/core/`: bot container, domain classes, Discord adapter, utility functions.
* `seller/app/middlewares/`: interaction pipeline decisions.
* `seller/app/pages/`: page/handler classes that process interactions and render Discord responses.
* `seller/app/senders/`: delivery strategies for Discord replies, edits, modals, direct messages, and temporary messages.
* `seller/app/apis/`: HTTP adapters for Macrosoft services and Discord webhooks.
* `seller/app/routines/`: reusable domain routines shared by pages.
* `seller/configuration.json`: environment-specific runtime configuration.

## Product Shape

```yaml
section: docs.overview.product-shape
title: Product Shape
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [product, package]
```

The package should provide:

* A stable interaction model independent from raw Discord event shapes.
* A bot/application container for registering middlewares, pages, APIs, routines, senders, language dictionaries, and access groups.
* A Discord adapter boundary that owns `discord.js` specifics.
* A TypeScript-first component model for pages, handlers, middleware, integrations, and CLI generated files.
* A scaffolding CLI for creating projects and generating components after project creation.

```mermaid
flowchart LR
    App[Application code] --> Framework[Stable TypeScript framework API]
    Framework --> Adapter[Discord adapter]
    Adapter --> Discord[Discord and discord.js]
    Framework --> CLI[Scaffolding CLI]
    Framework --> Runtime[Bot runtime]
```

