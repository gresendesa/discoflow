# Application Components

```yaml
section: docs.application-components
title: Application Components
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, components, seller]
```

Seller is composed from a small set of reusable component categories. These categories are the strongest candidates for public TypeScript framework contracts.

[@ref: Interaction lifecycle](interaction-lifecycle.md#docs.interaction-lifecycle)
[@ref: TypeScript contract](typescript-contract.md#docs.typescript-contract)

## Bot Container

```yaml
section: docs.application-components.bot-container
title: Bot Container
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [bot, container]
```

`Bot` is the runtime registry and coordinator.

Responsibilities:

* hold configuration and logger
* register APIs, mock APIs, routines, middlewares, pages, handlers, and access groups
* store language dictionary and default language
* run receive/send middleware pipelines
* select and execute page/handler objects
* send responses through selected senders
* delegate Discord event binding to `DiscordBot`

## Pages As Handlers

```yaml
section: docs.application-components.pages-as-handlers
title: Pages As Handlers
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [pages, handlers]
```

`AbstractPage` acts as both handler and renderer.

`handle(interaction, deliverToPage, reject)` decides where the interaction should go next. `deliverToPage()` accepts a page name, data, optional handler override, and `handleFirst`.

`render(interaction, data, resolve, reject)` sends the response. Most concrete pages implement `build()` to create a Discord response and rely on base rendering behavior.

```mermaid
classDiagram
    class AbstractPage {
      +handle(interaction, deliverToPage, reject)
      +execute(interaction)
      +build(interaction, data)
      +render(interaction, data, resolve, reject)
      +submit(interaction, data)
    }
    class ConcretePage {
      +static NAME
      +static ALLOWED_ACCESS_GROUPS
      +build(interaction, data)
      +handle(interaction, deliverToPage, reject)
    }
    AbstractPage <|-- ConcretePage
```

## Middlewares

```yaml
section: docs.application-components.middlewares
title: Middlewares
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [middlewares, pipeline]
```

Middlewares implement `hasCriteria()`, `onReceive()`, and `onSend()`.

Seller uses middlewares for:

* maintenance mode
* direct messages
* channel firewalling
* slash command routing
* ticket routing
* session reception and persistence
* loading/defer behavior for buttons, dropdowns, and modals
* user information and language loading
* payment moderation flow
* room creation and cleanup
* regress/close-session signals

## Senders

```yaml
section: docs.application-components.senders
title: Senders
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [senders, responses]
```

Senders isolate response delivery strategy from page rendering.

Observed strategies include:

* edit a tracked session message
* create a message in a newly created channel
* reply ephemerally to interactions
* update or defer Discord interactions
* deliver modals
* send direct messages
* dump temporary messages into a channel
* notify payment channels

## Feature Pages

```yaml
section: docs.application-components.feature-pages
title: Feature Pages
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [pages, features]
```

Feature modules under `seller/app/pages/` include:

* `default`: home, info, config, loading, close session, exception, confirm, customer registration, generic modal helpers, maintenance.
* `support`: ticket modal, ticket actions, closed ticket record, FAQ.
* `devs`: developer home, CloudScript key, macro area, whitelist, modules.
* `management`: management home and session management.
* `store`: store home, macro store, payment method, waiting payment, PIX, finished orders, customer macro orders, modal helpers.
* `macros`: customer macro ownership and access username flow.
* `command`: slash command home, success, exception, order details.
* `panel`: partner/manager panel, withdraw flows, transfer batch notification and voucher flows.

