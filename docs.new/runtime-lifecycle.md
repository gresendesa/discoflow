# Runtime Lifecycle

```yaml
section: docs.new.runtime-lifecycle
title: Runtime Lifecycle
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, runtime, lifecycle]
```

The runtime lifecycle transforms raw adapter events into stable interactions, passes them through middleware, resolves application components, sends responses, and records lifecycle results.

[@ref: Package architecture](package-architecture.md#docs.new.package-architecture)
[@ref: Security logging](security.md#docs.new.security.logging-and-errors)

## Interaction Flow

```yaml
section: docs.new.runtime-lifecycle.interaction-flow
title: Interaction Flow
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [interaction, flow]
```

Required flow:

* Adapter receives a Discord event.
* Adapter creates a framework `Interaction`.
* Runtime runs receive middleware in deterministic order.
* Runtime resolves a page route.
* The page controller returns a navigation or response decision.
* Runtime renders a transport-neutral response.
* Sender delivers the response through the adapter.
* Runtime runs send middleware in reverse order.
* Runtime records success, handled error, or unhandled error.

Only the adapter owns the Discord event object. The runtime receives a stable `Interaction` and must not import or depend on `discord.js`.

```mermaid
sequenceDiagram
    participant Discord
    participant Adapter
    participant Runtime
    participant Middleware
    participant Page
    participant Sender

    Discord->>Adapter: raw event
    Adapter->>Runtime: Interaction
    Runtime->>Middleware: onReceive
    Middleware-->>Runtime: Interaction context
    Runtime->>Page: handle controller
    Page-->>Runtime: route or response
    Runtime->>Sender: ResponsePayload
    Sender->>Adapter: delivery operation
    Adapter->>Discord: reply/edit/modal/defer
    Runtime->>Middleware: onSend
```

## Lifecycle Statuses

```yaml
section: docs.new.runtime-lifecycle.statuses
title: Lifecycle Statuses
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [status, lifecycle]
```

The package should support independent lifecycle markers instead of a fragile single mutable state.

Recommended markers:

* `received`
* `routed`
* `responded`
* `completed`
* `skipped`
* `failed`

The runtime may keep additional internal markers, but public status semantics must be documented.

## Error Handling

```yaml
section: docs.new.runtime-lifecycle.error-handling
title: Error Handling
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [errors, lifecycle]
```

Error behavior:

* application errors should be catchable by configured error handlers
* framework errors should include diagnostic context without secrets
* recursive error handling must have a loop limit
* failed interactions should be observable in logs and tests
* generated projects should include a default safe error page or response
