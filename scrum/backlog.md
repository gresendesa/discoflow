# Backlog Consolidator

```yaml
section: backlog
schema: schema/backlog.schema.yaml
title: Backlog Consolidator
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
type: consolidator
scope: backlog
detail_directory: scrum/backlog/
tags: [backlog, scrum, memory, consolidator]
```

This file is the synthetic consolidator for backlog items.

Full details for each backlog item are stored in dedicated files under `scrum/backlog/`.

[@include: Backlog convention](backlog.md#backlog.convention)
[@ref: Constitution backlog rules](CONSTITUTION.md#constitution.agent-memory-management.backlog)
[@ref: Backlog ID convention](CONSTITUTION.md#constitution.naming-convention.backlog-items)
[@ref: PO priority rule](CONSTITUTION.md#constitution.sprint-planning.po-priority-rule)

## Objective

```yaml
section: backlog.objective
title: Backlog Objective
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [objective, backlog]
```

Maintain a concise index of backlog items, keeping only the fields required for planning, tracking, and navigation.

Detailed scope, acceptance criteria, dependencies, owner, and history must remain in the corresponding item file.

## Convention

```yaml
section: backlog.convention
title: Backlog Convention
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
item_id_format: B-XXX
detail_file_pattern: scrum/backlog/B-XXX.md
tags: [convention, backlog, ids]
```

* Backlog item ID: `B-XXX`.
* Detailed file: `scrum/backlog/B-XXX.md`.

[@ref: Backlog item details rule](CONSTITUTION.md#constitution.agent-memory-management.backlog-items)

## Synthetic Item Summary

```yaml
section: backlog.synthetic-summary
title: Synthetic Item Summary
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
groups:
  - done
  - pending
  - planned
  - doing
  - review
tags: [summary, backlog]
```

This section groups backlog items by operational status.

### Done

```yaml
section: backlog.synthetic-summary.done
title: Done Backlog Items
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
item_status: done
items: [B-001, B-002]
tags: [backlog, done]
```

### B-001 - Documentar objetivo do pacote e funcionamento do seller

```yaml
section: backlog.synthetic-summary.done.B-001
id: B-001
title: Documentar objetivo do pacote e funcionamento do seller
status: done
po_priority: 1
risk: medium
detail_file: scrum/backlog/B-001.md
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [backlog, documentation, seller, typescript, discord]
```

Detailed backlog item URI: `backlog/B-001.md#backlog.item.B-001`

### B-002 - Refinar especificacao publica do pacote

```yaml
section: backlog.synthetic-summary.done.B-002
id: B-002
title: Refinar especificacao publica do pacote
status: done
po_priority: 1
risk: high
detail_file: scrum/backlog/B-002.md
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [backlog, specification, package, typescript, discord, cli, security]
```

[@ref: B-002 details](backlog/B-002.md#backlog.item.B-002)

### Pending

```yaml
section: backlog.synthetic-summary.pending
title: Pending Backlog Items
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
item_status: pending
items: []
tags: [backlog, pending]
```

No items registered.

### Planned

```yaml
section: backlog.synthetic-summary.planned
title: Planned Backlog Items
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
item_status: planned
items: []
tags: [backlog, planned]
```

No items registered.

### Doing

```yaml
section: backlog.synthetic-summary.doing
title: Backlog Items In Progress
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
item_status: doing
items: []
tags: [backlog, doing]
```

No items registered.

### Review

```yaml
section: backlog.synthetic-summary.review
title: Backlog Items In Review
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
item_status: review
items: [B-003]
tags: [backlog, review]
```

### B-003 - Criar MVP TypeScript evolutivo do pacote discoflow

```yaml
section: backlog.synthetic-summary.review.B-003
id: B-003
title: Criar MVP TypeScript evolutivo do pacote discoflow
status: review
po_priority: 1
risk: high
detail_file: scrum/backlog/B-003.md
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [backlog, mvp, implementation, typescript, discord, cli, security, tests, discoflow]
```

[@ref: B-003 details](backlog/B-003.md#backlog.item.B-003)

## Synthetic Template for New Items

```yaml
section: backlog.template.synthetic-item
title: Synthetic Template for New Backlog Items
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
template_fields:
  - id
  - title
  - status
  - po_priority
  - risk
  - detail_file
allowed_statuses:
  - todo
  - doing
  - blocked
  - done
  - obsolete
tags: [template, backlog]
```

Use this template when adding a new backlog item to the consolidator:

```markdown
### B-XXX - Item title

```yaml
section: backlog.item.B-XXX
id: B-XXX
title: Item title
status: todo
po_priority:
risk:
detail_file: scrum/backlog/B-XXX.md
owner: "gresendesa"
created_at:
updated_at:
```

Detailed backlog item URI: `backlog/B-XXX.md#backlog.item.B-XXX`
```

[@ref: Record standard](CONSTITUTION.md#constitution.record-standard)
[@ref: Default statuses](CONSTITUTION.md#constitution.record-standard.statuses)
