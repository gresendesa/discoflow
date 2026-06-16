# Seller Startup

```yaml
section: docs.seller-startup
title: Seller Startup
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, seller, startup, bootstrap]
```

`seller/index.js` composes the application by instantiating preferences, creating a `Bot`, registering modules, setting defaults, and starting the Discord client.

[@ref: Components](application-components.md#docs.application-components)
[@ref: Configuration](configuration.md#docs.configuration)

## Bootstrap Sequence

```yaml
section: docs.seller-startup.bootstrap-sequence
title: Bootstrap Sequence
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [startup, sequence]
```

Startup flow:

* Load `configuration.json` through `Preferences`.
* Create `Bot(pref, DefaultLogger)`.
* Register APIs under names such as `bunker`, `cloudscript`, `download`, `exception`, `store_notification`, and `pay`.
* Register mock APIs only outside production.
* Register the `ownership` routine.
* Register middlewares in ordered pipeline sequence.
* Register page modules from each feature area.
* Set default and exception handler pages.
* Set language dictionary and default language.
* Register access groups from configuration.
* Attach process-level unhandled rejection reporting.
* Call `bot.start()`.

```mermaid
flowchart TD
    Config[configuration.json] --> Pref[Preferences]
    Pref --> Bot[Bot container]
    Bot --> APIs[Register APIs and mock APIs]
    Bot --> Routines[Register routines]
    Bot --> Middlewares[Register middleware pipeline]
    Bot --> Pages[Register page modules]
    Bot --> Defaults[Set default, exception, language, access groups]
    Defaults --> Start[bot.start]
    Start --> Discord[DiscordBot.start]
```

## Startup Invariants

```yaml
section: docs.seller-startup.invariants
title: Startup Invariants
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [startup, invariants]
```

`Bot.start()` requires a default language and default handler name before starting the Discord adapter.

The order of registered middlewares is significant for receive processing. Send processing runs through the same middleware list in reverse order.

Page modules export classes with stable `NAME` fields. The bot registers page instances by those names and later uses the same names as handler/page routing identifiers.

