# Development Practices

```yaml
section: docs.new.development-practices
title: Development Practices
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, development, best-practices]
```

Generated projects and package internals should encourage maintainable TypeScript development.

[@ref: Testing and compatibility](testing-compatibility.md#docs.new.testing-compatibility)
[@ref: Public API contracts](public-api-contracts.md#docs.new.public-api-contracts)

## TypeScript Rules

```yaml
section: docs.new.development-practices.typescript-rules
title: TypeScript Rules
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [typescript, rules]
```

Recommended rules:

* strict TypeScript mode
* explicit public exported types
* no implicit `any` in generated code
* discriminated unions for interaction types
* typed response builders
* typed component context
* typed configuration schema

## Project Structure

```yaml
section: docs.new.development-practices.project-structure
title: Project Structure
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [project, structure]
```

Recommended generated structure:

```text
src/
  app.ts
  config/
  pages/
  middleware/
  senders/
  api/
  routines/
  commands/
  policies/
  locales/
  tests/
```

The package may offer a minimal template and a fuller template. Both should use the same public API contracts.

## Observability

```yaml
section: docs.new.development-practices.observability
title: Observability
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [observability, logging]
```

The package should support:

* injectable logger
* lifecycle event hooks
* structured diagnostics
* optional metrics hooks
* redacted error context
* test-friendly runtime reports

## Documentation Expectations

```yaml
section: docs.new.development-practices.documentation
title: Documentation Expectations
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [documentation, docs]
```

Public package documentation should include:

* quickstart
* CLI reference
* component authoring guide
* security guide
* migration notes for breaking changes
* adapter compatibility notes
* examples that do not include real secrets

