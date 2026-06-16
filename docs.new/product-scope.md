# Product Scope

```yaml
section: docs.new.product-scope
title: Product Scope
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, scope, package, audience]
```

The package is a TypeScript framework for building Discord bots with a stable application-level API.

The target user is any npm user who wants to create a Discord bot without binding their application code directly to Discord event shapes or `discord.js` implementation details.

[@ref: Package architecture](package-architecture.md#docs.new.package-architecture)
[@ref: Public API contracts](public-api-contracts.md#docs.new.public-api-contracts)

## Goals

```yaml
section: docs.new.product-scope.goals
title: Goals
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [goals, product]
```

The package should:

* expose stable TypeScript contracts for bot applications
* isolate Discord and `discord.js` changes behind adapters
* make interaction handling explicit and testable
* provide a component model for middleware, pages, senders, APIs, routines, and commands
* provide a CLI for project and component scaffolding
* encourage secure defaults and maintainable generated projects
* support small bots first without blocking growth into larger projects

## Non Goals

```yaml
section: docs.new.product-scope.non-goals
title: Non Goals
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [non-goals]
```

The package should not:

* include seller-specific business flows
* ship private integrations from the discovery application
* require users to adopt a specific external backend
* expose raw Discord event classes as the main application API
* scaffold committed secrets, tokens, webhook URLs, or private IDs
* promise compatibility with every Discord behavior without adapter support and tests

## Reusable Concepts From Discovery

```yaml
section: docs.new.product-scope.reusable-concepts
title: Reusable Concepts From Discovery
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [seller-analysis, reusable]
```

Reusable concepts retained from the seller analysis:

* interaction abstraction
* ordered middleware pipeline
* page-based navigation where each page includes controller and view behavior
* sender delivery strategies
* API adapter registration
* reusable routine services
* language dictionary support
* access policy checks
* typed runtime configuration
* generated project and component structure

Seller-specific concepts are used only as examples of why these abstractions exist.
