# Interaction Lifecycle

```yaml
section: docs.interaction-lifecycle
title: Interaction Lifecycle
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, interaction, lifecycle, middleware]
```

The central runtime concept is `Interaction`. It wraps incoming Discord data into a framework-level object carrying type, status flags, language, incoming and outgoing communication, sender, handler name, page name, props, and page data.

[@ref: Components](application-components.md#docs.application-components)
[@ref: TypeScript contract](typescript-contract.md#docs.typescript-contract)

## Input Sources

```yaml
section: docs.interaction-lifecycle.input-sources
title: Input Sources
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [discord, inputs]
```

The Discord adapter translates these Discord inputs into internal interactions:

* messages as `DEFAULT`
* reactions as `REACTION`
* buttons as `BUTTON`
* string select menus as `DROPDOWN`
* modal submissions as `MODAL`
* slash commands as `COMMAND`

## Runtime Flow

```yaml
section: docs.interaction-lifecycle.runtime-flow
title: Runtime Flow
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [runtime, flow]
```

The runtime path is:

* `DiscordBot` receives a Discord event and builds an `Interaction`.
* `Bot.intermediateInteraction()` runs `onReceive` middlewares in registration order.
* `Bot.processInteraction()` selects a page/handler by `interaction.handlerName`, falling back to the default handler.
* The selected page `handle()` method resolves the next page name, data, next handler, and optional `handleFirst` behavior.
* The selected page `render()` method builds a Discord response and sends it through the interaction sender.
* `onSend` middlewares run in reverse registration order.
* Session state and breadcrumbs are persisted by middleware when applicable.

```mermaid
sequenceDiagram
    participant D as Discord
    participant A as DiscordBot adapter
    participant B as Bot
    participant M as Middlewares
    participant P as Page/Handler
    participant S as Sender
    participant API as APIs

    D->>A: event
    A->>B: Interaction
    B->>M: onReceive pipeline
    M-->>API: load/update context
    M-->>B: routed Interaction
    B->>P: execute(handle)
    P-->>B: page + data + next handler
    B->>P: submit(render)
    P->>S: response payload
    S->>D: reply/edit/modal/direct message
    B->>M: onSend pipeline
    M-->>API: persist state
```

## Status Flags

```yaml
section: docs.interaction-lifecycle.status-flags
title: Status Flags
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [interaction, status]
```

`Interaction` uses byte flags rather than a single status value. Relevant statuses are:

* `GUEST`: initial interaction state.
* `WELCOMED`: receive middlewares should stop processing this interaction.
* `GREETED`: send middlewares should stop processing this interaction.
* `DONE`: normal processing completed.
* `ERROR`: exception path was activated.

This flag model is a useful candidate for the TypeScript package because it allows independent lifecycle markers instead of one mutable enum state.

## Error Flow

```yaml
section: docs.interaction-lifecycle.error-flow
title: Error Flow
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [errors, lifecycle]
```

When processing fails, `Bot.processInteraction()` can assign the exception handler page, attach the fatal exception to interaction props, mark the interaction as `ERROR`, and re-enter processing. A hop counter prevents unbounded loops.

