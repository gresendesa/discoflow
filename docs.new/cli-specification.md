# CLI Specification

```yaml
section: docs.new.cli-specification
title: CLI Specification
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, cli, scaffolders]
```

The CLI should create complete TypeScript Discord bot projects and generate components after project creation.

[@ref: Component model](component-model.md#docs.new.component-model)
[@ref: Security](security.md#docs.new.security)

## Command Surface

```yaml
section: docs.new.cli-specification.command-surface
title: Command Surface
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cli, commands]
```

Required commands:

* `new <project-name>`: create a new project.
* `generate middleware <name>`: create middleware.
* `generate page <name>`: create a page.
* `generate sender <name>`: create a sender.
* `generate api <name>`: create an API adapter.

Recommended additional commands:

* `generate command <name>`
* `generate routine <name>`
* `generate event-adapter <name>`
* `generate language <name>`
* `generate config <name>`
* `generate policy <name>`
* `generate test <component>`
* `generate mock <api-name>`
* `check`
* `doctor`
* `deploy-commands`

The CLI must not expose `generate handler` as a separate generator. A page already owns both controller behavior and view construction, so handler generation belongs inside `generate page`.

## New Project Output

```yaml
section: docs.new.cli-specification.new-project-output
title: New Project Output
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cli, project-scaffold]
```

A generated project should include:

* `package.json`
* `tsconfig.json`
* source directory
* app entrypoint
* starter page
* starter middleware
* starter sender or default sender import
* typed configuration file
* `.env.example`
* `.gitignore`
* test setup
* README with local development steps
* scripts for `dev`, `build`, `test`, `lint`, and optional command deployment

Generated projects must not contain real Discord tokens, webhook URLs, guild IDs, or private integration credentials.

## Generator Behavior

```yaml
section: docs.new.cli-specification.generator-behavior
title: Generator Behavior
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cli, generators]
```

Generators should:

* produce strict TypeScript
* update registries or route maps when the project uses them
* add tests or test stubs when useful
* avoid overwriting user files without confirmation
* be idempotent where practical
* support dry-run output
* print the files they create or modify

```mermaid
flowchart TD
    CLI[CLI command] --> Validate[Validate project context]
    Validate --> Plan[Plan file changes]
    Plan --> DryRun{dry run?}
    DryRun -- yes --> Preview[Print planned changes]
    DryRun -- no --> Write[Write files]
    Write --> Format[Format generated files]
    Format --> Summary[Print summary]
```

## CLI Safety

```yaml
section: docs.new.cli-specification.safety
title: CLI Safety
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cli, safety]
```

The CLI should never:

* write real secrets
* delete user files by default
* silently overwrite customized files
* require global installation to create or maintain a project
* require Discord network access for code generation
