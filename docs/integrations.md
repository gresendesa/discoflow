# Integrations

```yaml
section: docs.integrations
title: Integrations
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, integrations, apis, routines]
```

Seller integrates Discord with Macrosoft services through named API adapters registered on `bot.apis`.

[@ref: Configuration](configuration.md#docs.configuration)
[@ref: Components](application-components.md#docs.application-components)

## API Adapters

```yaml
section: docs.integrations.api-adapters
title: API Adapters
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [apis, adapters]
```

Observed adapters:

* `MacrosoftAPI` registered as `bunker`: sessions, customer info, tickets, macro ownership, offers, orders, payment authorization, transfer obligations, and cached reads.
* `CloudScriptAPI` registered as `cloudscript`: packages, modules, whitelist operations.
* `DownloadAPI` registered as `download`: module catalog retrieval.
* `MacrosoftPaymentAPI` registered as `pay`: PIX payment requests, vouchers, refunds, and payment parsing helpers.
* `ExceptionWebhook` registered as `exception`: exception notification to Discord webhook.
* `StoreNotificationWebhook` registered as `store_notification`: store/order notifications to Discord webhook.
* `MacrosoftAPIMock` registered only outside production for bunker-like API behavior.

## Routine Layer

```yaml
section: docs.integrations.routine-layer
title: Routine Layer
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [routines, domain]
```

`OwnershipRoutine` centralizes reusable macro ownership behavior.

Key responsibilities:

* validate and register macro access usernames
* update CloudScript whitelist entries
* claim macro access in Bunker
* authorize macro orders
* notify customers by direct message after authorization
* emit status flags that pages can translate into user-facing outcomes

```mermaid
flowchart LR
    Page[Page] --> Routine[OwnershipRoutine]
    Routine --> Bunker[bot.apis.bunker]
    Routine --> CloudScript[bot.apis.cloudscript]
    Routine --> Notification[bot.apis.store_notification]
    Routine --> DM[DMSender]
```

## Caching Pattern

```yaml
section: docs.integrations.caching-pattern
title: Caching Pattern
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cache, api]
```

`APICacheStore`, `APICacheContext`, and `APICache` support context-specific cache entries keyed by identifiers and invalidated by last-update timestamps. Bunker uses this for orders, accesses, offers, and obligations.

This should become a typed cache helper or integration utility in the future package rather than staying embedded in one application adapter.

