# Component Model

```yaml
section: docs.new.component-model
title: Component Model
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, components, model]
```

The component model is the main application authoring surface.

[@ref: CLI specification](cli-specification.md#docs.new.cli-specification)
[@ref: Public API contracts](public-api-contracts.md#docs.new.public-api-contracts)

## Required Components

```yaml
section: docs.new.component-model.required-components
title: Required Components
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [components, required]
```

Core components:

* Middleware: transforms, enriches, blocks, or redirects interactions.
* Page: owns both controller behavior and view construction.
* Sender: delivers a response with a chosen strategy.
* API adapter: encapsulates external service calls.

These four components must be supported by the CLI because they were explicitly requested for the public package.

## Page Contract

```yaml
section: docs.new.component-model.page-contract
title: Page Contract
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [page, controller, view]
```

A page is the primary route target. It includes both:

* controller behavior: `handle` decides what should happen for an interaction.
* view construction: `build` or `render` creates the response payload.

Because a page already includes the handler/controller role, the public package should not expose a separate handler generator. If the internal runtime uses helper functions or private handler abstractions, those details should not become a first-class CLI component.

## Useful Components

```yaml
section: docs.new.component-model.useful-components
title: Useful Components
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [components, optional]
```

Additional useful components:

* Routine: reusable service that coordinates multiple integrations or domain operations.
* Command: slash command or command-like action definition.
* Event adapter: optional adapter for non-message Discord events.
* Language namespace: localization resource and typed lookup wrapper.
* Access policy: authorization checks by role, permission, guild, channel, or custom logic.
* Test fixture: generated mocks and harnesses for component tests.
* Integration mock: fake API implementation for local development and tests.

## Registration Model

```yaml
section: docs.new.component-model.registration-model
title: Registration Model
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [registration, runtime]
```

Registration should be deterministic, inspectable, and testable.

```mermaid
flowchart LR
    Project[User project] --> Registry[Framework registry]
    Registry --> Middlewares[Middlewares]
    Registry --> Pages[Pages: controller + view]
    Registry --> Senders[Senders]
    Registry --> APIs[API adapters]
    Registry --> Routines[Routines]
    Registry --> Policies[Access policies]
```

The package may support explicit registration in code, file-system discovery, or both. If file-system discovery exists, explicit registration must remain available for tests and advanced projects.

## Naming Rules

```yaml
section: docs.new.component-model.naming-rules
title: Naming Rules
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [naming, components]
```

Generated component names should:

* be stable
* be unique within their component category
* avoid leaking Discord implementation details
* be valid TypeScript identifiers where used in code
* support a user-facing route or command name when applicable
