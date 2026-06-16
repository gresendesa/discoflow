# Configuration

```yaml
section: docs.new.configuration
title: Configuration
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, configuration]
```

Configuration must be typed, validated, and safe by default.

[@ref: Security](security.md#docs.new.security)
[@ref: Development practices](development-practices.md#docs.new.development-practices)

## Configuration Sources

```yaml
section: docs.new.configuration.sources
title: Configuration Sources
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [configuration, sources]
```

Recommended source order:

* package defaults
* project configuration
* environment-specific configuration
* environment variables
* explicit runtime overrides for tests

Secrets must come from environment variables or a secret provider, not committed project files.

## Required Values

```yaml
section: docs.new.configuration.required-values
title: Required Values
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [configuration, required]
```

Common required values:

* Discord bot token
* Discord client ID
* Discord guild ID when using guild-scoped commands
* enabled intents
* default locale
* log level
* environment name

The package should validate missing required values before connecting to Discord.

## Typed Validation

```yaml
section: docs.new.configuration.typed-validation
title: Typed Validation
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [configuration, validation]
```

The package should provide or recommend schema validation for configuration.

Validation should:

* report all missing required fields when practical
* redact secret values from error messages
* distinguish development and production requirements
* support test configuration overrides

