# Configuration

```yaml
section: docs.configuration
title: Configuration
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, configuration, security]
```

Seller reads `seller/configuration.json` through `Preferences`. It selects either `production` or `development` based on the `release.production` flag.

[@ref: Seller startup](seller-startup.md#docs.seller-startup)
[@ref: TypeScript contract](typescript-contract.md#docs.typescript-contract)

## Runtime Configuration Areas

```yaml
section: docs.configuration.runtime-areas
title: Runtime Configuration Areas
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [configuration, runtime]
```

The current configuration includes:

* debug level and version
* API base URLs, timeouts, and authorization values
* middleware settings such as category IDs, starting channels, and payment channel IDs
* access groups mapped to Discord role IDs
* webhook endpoints
* default language
* bot self ID
* Discord token, guild ID, client ID, command prefix, and emojis

## Security Notes

```yaml
section: docs.configuration.security-notes
title: Security Notes
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [security, secrets]
```

The current seller configuration stores sensitive tokens and webhook URLs directly in JSON.

The TypeScript package should avoid this pattern. Generated applications should load secrets from environment variables or a secret provider and keep only non-secret defaults in committed configuration files.

Recommended package behavior:

* validate required configuration at startup
* expose typed configuration schemas
* support per-environment config layering
* never scaffold committed real tokens
* generate `.env.example` placeholders

## Access Control

```yaml
section: docs.configuration.access-control
title: Access Control
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [access-control, roles]
```

Seller registers access groups from configuration into `AccessGroup` objects. Pages can declare `ALLOWED_ACCESS_GROUPS`, and `Bot.processInteraction()` checks the incoming user's roles before executing the page/handler.

This is a clear candidate for a stable framework-level authorization contract.

