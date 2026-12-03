---
name: ub-architecture
description: Apply only the Architecture guidance from Robert C. Martin's ub-mode when designing or reviewing domain types, input boundaries, idempotent operations, or mutable state ownership. Use for an architecture decision in code; skip routine UI styling and unrelated workflow tasks.
---

# UB architecture

Adapted from the [Architecture section of Robert C. Martin's `ub-mode`](https://github.com/unclebob/ub-mode/blob/master/SKILL.md#architecture), published under the [MIT license](https://github.com/unclebob/ub-mode/blob/master/LICENSE). This is a project-specific adaptation of that section, not the complete `ub-mode` skill and not a complete guide to Clean Architecture.

## Model the domain

- Use domain terms consistently in code and maintain their meanings in the project's existing glossary or domain documentation when they matter across tasks.
- Shape types and operations so a known invalid business state is difficult to represent. Identify which guarantees are compile-time and which require runtime checks.
- Keep code that is already clear and local in place; create a new abstraction when it resolves a real modeling or dependency problem.

## Guard boundaries and use types

- Parse and validate external data where it enters a trusted part of the application. Convert it into the internal type once; repeat validation only when data crosses a new trust boundary.
- Keep business decisions in pure functions where practical, with I/O and mutable effects at their boundaries.
- Use types to rule out invalid combinations. Resolve type errors by correcting the model or input handling instead of suppressing the compiler.

## Make retries safe

- For an operation that can be repeated after a timeout, retry, or partial failure, define what repeating it should do and how duplicate effects are prevented. Check whether the required guarantee belongs to the backend, frontend, or both.

## Own mutable state

- Give independent consumers separate mutable state when they do not need to coordinate through one instance.
- When state must be shared, designate one writer or one explicit coordination point. Make the ownership visible in the code.

When reviewing a change, name the concrete invalid state, input boundary, retry scenario, or competing writers that justify the recommendation. If none applies, do not manufacture an architecture issue.
