# Architecture Memory

```yaml
section: architecture
title: Architecture Memory
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
type: architecture_memory
tags: [architecture, cli, memory, smd]
```

This file records architecture notes.

## Product Direction

```yaml
section: architecture.product-direction
title: Product Direction
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [architecture, product, typescript, discord, npm, cli]
```

The project will evolve from the functional JavaScript Discord bot in `seller/` into a reusable npm package written rigorously in TypeScript.

The package must wrap Discord bot development behind a stable project-level API contract, insulating bot applications from routine Discord API and `discord.js` changes whenever possible.

The package must also provide a scaffolding CLI that can create an initial project structure and generate components after project creation, in a workflow comparable to Django's `manage.py`.

[@ref: B-001 documentation backlog item](backlog/B-001.md#backlog.item.B-001)

## Implementation Baseline

```yaml
section: architecture.implementation-baseline
title: Implementation Baseline
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
language:
template_engine: Jinja2
mdbind_integration: smd
tags: [architecture, implementation, foundation]
```
