# TypeScript Contract

```yaml
section: docs.typescript-contract
title: TypeScript Contract
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, typescript, contract, package]
```

The future npm package should not expose raw `discord.js` as the primary application contract. It should expose typed framework interfaces and keep Discord-specific details inside adapters.

[@ref: Overview](overview.md#docs.overview)
[@ref: Interaction lifecycle](interaction-lifecycle.md#docs.interaction-lifecycle)
[@ref: Scaffolding CLI](scaffolding-cli.md#docs.scaffolding-cli)

## Candidate Public Interfaces

```yaml
section: docs.typescript-contract.public-interfaces
title: Candidate Public Interfaces
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [typescript, interfaces]
```

Candidate stable interfaces:

* `BotApp` or `Bot`: application container and registry.
* `Interaction`: stable framework interaction object.
* `IncomingCommunication` and `OutgoingCommunication`: transport-neutral message models.
* `Middleware`: receive/send pipeline component.
* `Page` and `Handler`: navigation, processing, and rendering contracts.
* `Sender`: response delivery strategy.
* `DiscordAdapter`: maps Discord events and response builders to framework objects.
* `ApiClient` and `Routine`: reusable integration/domain services.
* `LanguageDictionary`: typed localization provider.
* `AccessGroup` and authorization policy interfaces.

## Adapter Boundary

```yaml
section: docs.typescript-contract.adapter-boundary
title: Adapter Boundary
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [discord, adapter]
```

The adapter should own:

* `discord.js` imports
* Discord client construction
* event subscription
* raw event parsing
* embed, button, dropdown, modal, attachment, and channel builders
* reply, edit, defer, modal, DM, and channel operations
* compatibility changes across Discord API or `discord.js` versions

Application code should receive framework objects and builders that remain stable.

```mermaid
flowchart TB
    subgraph PublicAPI[Stable package API]
        Interaction[Interaction]
        Middleware[Middleware]
        Page[Page/Handler]
        Sender[Sender]
        Config[Typed Config]
    end
    subgraph InternalAdapter[Internal Discord adapter]
        DiscordEvents[Discord events]
        DiscordBuilders[discord.js builders]
        DiscordOps[reply/edit/defer/modal/channel ops]
    end
    DiscordEvents --> Interaction
    Page --> Sender
    Sender --> DiscordOps
    DiscordBuilders --> Sender
```

## Migration Implications

```yaml
section: docs.typescript-contract.migration-implications
title: Migration Implications
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [migration, seller]
```

Seller concepts should be migrated by contract, not by copying JavaScript shapes exactly.

Important changes for the package:

* split handler and page contracts if that improves clarity, while preserving seller's navigation model
* make interaction props typed or schema-bound where practical
* replace magic string signals with typed commands/actions
* make middleware order explicit and testable
* move secrets out of committed JSON
* provide typed response builders independent from `discord.js`
* provide automated tests for adapter contracts and middleware routing

