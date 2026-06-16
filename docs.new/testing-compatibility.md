# Testing and Compatibility

```yaml
section: docs.new.testing-compatibility
title: Testing and Compatibility
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [docs-new, testing, compatibility]
```

The package's main promise is that application code can remain stable while Discord and `discord.js` evolve. That promise needs tests.

[@ref: Runtime lifecycle](runtime-lifecycle.md#docs.new.runtime-lifecycle)
[@ref: Security](security.md#docs.new.security)

## Test Layers

```yaml
section: docs.new.testing-compatibility.test-layers
title: Test Layers
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [testing, layers]
```

Recommended test layers:

* unit tests for public contracts
* middleware pipeline tests
* page controller and view tests using fake interactions
* sender tests using adapter mocks
* configuration validation tests
* CLI snapshot or fixture tests
* Discord adapter compatibility tests
* generated project smoke tests

## Compatibility Policy

```yaml
section: docs.new.testing-compatibility.compatibility-policy
title: Compatibility Policy
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [compatibility, semver]
```

The package should document:

* supported Node.js versions
* supported TypeScript versions
* supported `discord.js` major versions
* how adapter compatibility is tested
* what counts as a breaking change
* migration guidance for breaking changes

## Release Gates

```yaml
section: docs.new.testing-compatibility.release-gates
title: Release Gates
status: active
owner: "gresendesa"
created_at: 2026-06-16
updated_at: 2026-06-16
tags: [release, gates]
```

Before release, maintainers should run:

* typecheck
* lint
* unit tests
* CLI fixture tests
* generated project build test
* adapter compatibility tests
* documentation link or example validation where practical

```mermaid
flowchart TD
    Change[Package change] --> Typecheck
    Typecheck --> UnitTests[Unit tests]
    UnitTests --> CLITests[CLI fixture tests]
    CLITests --> AdapterTests[Adapter compatibility tests]
    AdapterTests --> GeneratedBuild[Generated project build]
    GeneratedBuild --> Release[Release candidate]
```
