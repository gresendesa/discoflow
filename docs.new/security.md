# Security

```yaml
section: docs.new.security
title: Security
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, security, best-practices]
```

Security is part of the package contract because generated projects will be used by public npm users who may be new to Discord bot development.

[@ref: CLI safety](cli-specification.md#docs.new.cli-specification.safety)
[@ref: Configuration](configuration.md#docs.new.configuration)

## Secret Management

```yaml
section: docs.new.security.secret-management
title: Secret Management
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [security, secrets]
```

Rules:

* never scaffold real tokens, webhook URLs, or private IDs
* generate `.env.example` with placeholders only
* include `.env` in generated `.gitignore`
* validate that required secrets exist at runtime
* redact secrets from logs and errors
* document Discord token rotation after accidental exposure

## Discord Permissions

```yaml
section: docs.new.security.discord-permissions
title: Discord Permissions
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [security, discord]
```

Generated projects should request the least Discord intents and permissions needed for the chosen template.

The CLI should avoid enabling privileged intents unless the user selects a template or option that needs them.

The package should make intent choices visible in configuration and documentation.

## Logging and Errors

```yaml
section: docs.new.security.logging-and-errors
title: Logging and Errors
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [security, logging, errors]
```

Logs and error responses should:

* avoid leaking tokens, request headers, webhook URLs, or full raw Discord payloads by default
* include enough correlation context for debugging
* allow structured logging adapters
* separate user-facing error messages from developer diagnostics

## Supply Chain

```yaml
section: docs.new.security.supply-chain
title: Supply Chain
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [security, supply-chain, npm]
```

Package maintainers should:

* keep the dependency graph small
* pin or range dependencies intentionally
* document supported Node.js versions
* publish with provenance when available
* use automated tests before release
* document how Discord and `discord.js` compatibility is verified

```mermaid
flowchart LR
    Template[Generated project] --> Env[.env ignored]
    Env --> Runtime[Runtime validation]
    Runtime --> Logs[Redacted logs]
    Runtime --> Discord[Least-privilege Discord access]
    Package[Package release] --> Tests[Automated tests]
    Tests --> Publish[Controlled npm publish]
```

