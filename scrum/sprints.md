# Sprints Consolidator

```yaml
section: sprints
schema: schema/sprints.schema.yaml
title: Sprints Consolidator
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
type: consolidator
scope: sprints
detail_directory: scrum/sprints/
tags: [sprints, scrum, memory, consolidator]
```

This file is the synthetic consolidator for project sprints.

Full details for each sprint are stored in dedicated files under `scrum/sprints/`.

[@include: Sprint convention](sprints.md#sprints.convention)
[@ref: Sprint planning policy](CONSTITUTION.md#constitution.sprint-planning)
[@ref: Sprint closing gate](CONSTITUTION.md#constitution.sprint-closing-gate)
[@ref: Sprint memory rule](CONSTITUTION.md#constitution.agent-memory-management.sprints)
[@ref: Backlog consolidator](backlog.md#backlog)

## Objective

```yaml
section: sprints.objective
title: Sprints Objective
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [objective, sprints]
```

Maintain a concise index of project sprints, keeping only status, focus, PO priority summary, risk, and pointer to the detailed sprint file.

## Convention

```yaml
section: sprints.convention
title: Sprint Convention
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
sprint_id_format: SPR-YYYY-NN
detail_file_pattern: scrum/sprints/SPR-YYYY-NN.md
tags: [convention, sprints, ids]
```

* Sprint ID: `SPR-YYYY-NN`.
* Detailed file: `scrum/sprints/SPR-YYYY-NN.md`.

[@ref: Sprint ID convention](CONSTITUTION.md#constitution.naming-convention.sprints)
[@ref: Sprint detail rule](CONSTITUTION.md#constitution.agent-memory-management.sprint-details)

## Registered Sprints

```yaml
section: sprints.registered
title: Registered Sprints
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
sprints: [SPR-2026-01, SPR-2026-02, SPR-2026-03]
tags: [sprints, registry]
```

### SPR-2026-01 - Documentacao inicial do seller

```yaml
section: sprints.SPR-2026-01
sprint_id: SPR-2026-01
title: Documentacao inicial do seller
status: done
focus: Documentar o objetivo do pacote TypeScript e o funcionamento do bot seller.
po_priority_summary: B-001 has PO Priority 1.
sprint_risk: medium
detail_file: scrum/sprints/SPR-2026-01.md
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [sprints, done, documentation, seller]
```

[@ref: SPR-2026-01 details](sprints/SPR-2026-01.md#sprint.SPR-2026-01)

### SPR-2026-02 - Especificacao publica do pacote

```yaml
section: sprints.SPR-2026-02
sprint_id: SPR-2026-02
title: Especificacao publica do pacote
status: done
focus: Refinar a especificacao publica do pacote TypeScript para criadores de bots Discord.
po_priority_summary: B-002 has PO Priority 1.
sprint_risk: high
detail_file: scrum/sprints/SPR-2026-02.md
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [sprints, done, specification, package, typescript, discord]
```

[@ref: SPR-2026-02 details](sprints/SPR-2026-02.md#sprint.SPR-2026-02)

### SPR-2026-03 - MVP TypeScript evolutivo do pacote

```yaml
section: sprints.SPR-2026-03
sprint_id: SPR-2026-03
title: MVP TypeScript evolutivo do pacote
status: planned
focus: Criar o MVP TypeScript do pacote discoflow com runtime minimo, CLI scaffolders, configuracao YAML, estado de sessao em memoria, seguranca e testes.
po_priority_summary: B-003 has PO Priority 1.
sprint_risk: high
detail_file: scrum/sprints/SPR-2026-03.md
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [sprints, planned, mvp, implementation, typescript, discord, cli, discoflow, configuration]
```

[@ref: SPR-2026-03 details](sprints/SPR-2026-03.md#sprint.SPR-2026-03)

### SPR-YYYY-NN Template

```yaml
section: sprints.template.SPR-YYYY-NN
title: Sprint Template
status: template
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
sprint_id: SPR-YYYY-NN
sprint_status:
focus:
po_priority_summary:
sprint_risk:
detail_file: scrum/sprints/SPR-YYYY-NN.md
tags: [sprints, template]
```

Use this template when registering a new sprint:

```markdown
### SPR-YYYY-NN - Sprint title

```yaml
section: sprints.SPR-YYYY-NN
sprint_id: SPR-YYYY-NN
title: Sprint title
status: planned
focus:
po_priority_summary:
sprint_risk:
detail_file: scrum/sprints/SPR-YYYY-NN.md
owner: "gresendesa"
created_at:
updated_at:
```

Detailed sprint URI: `sprints/SPR-YYYY-NN.md#sprint.SPR-YYYY-NN`
```

[@ref: Risk calculation](CONSTITUTION.md#constitution.sprint-planning.sprint-risk-calculation)
[@ref: PO priority scale](CONSTITUTION.md#constitution.sprint-planning.po-priority-scale)
