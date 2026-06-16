# Scaffolding CLI

```yaml
section: docs.scaffolding-cli
title: Scaffolding CLI
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs, cli, scaffolders]
```

The npm package should include a CLI that can create an initial project and later generate project components, similar in spirit to Django's `manage.py`.

[@ref: TypeScript contract](typescript-contract.md#docs.typescript-contract)
[@ref: Overview](overview.md#docs.overview)

## Project Scaffold

```yaml
section: docs.scaffolding-cli.project-scaffold
title: Project Scaffold
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cli, project]
```

A new project scaffold should create:

* package manifest and TypeScript configuration
* source directory
* application entrypoint
* framework config files
* environment example files
* starter pages/handlers
* starter middleware
* optional integration stubs
* test setup
* command scripts for development, build, test, and command deployment where applicable

## Component Generators

```yaml
section: docs.scaffolding-cli.component-generators
title: Component Generators
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cli, generators]
```

Expected generator targets:

* page
* handler
* middleware
* sender
* API client
* routine
* slash command
* language namespace
* access group or authorization policy
* test fixture

```mermaid
flowchart LR
    CLI[Package CLI] --> NewProject[new project]
    CLI --> Page[generate page]
    CLI --> Middleware[generate middleware]
    CLI --> API[generate api client]
    CLI --> Routine[generate routine]
    CLI --> Command[generate slash command]
    NewProject --> App[Typed bot application]
```

## Design Rule

```yaml
section: docs.scaffolding-cli.design-rule
title: Design Rule
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [cli, design]
```

Generated code must depend on the package's stable TypeScript contracts, not directly on raw Discord event classes. This keeps scaffolded applications aligned with the project's main goal: survive Discord API changes through a controlled adapter boundary.

