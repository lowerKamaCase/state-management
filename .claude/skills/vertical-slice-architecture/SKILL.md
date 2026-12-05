---
name: vertical-slice-architecture
description: Design or review application code around user requests and use cases using Vertical Slice Architecture. Use when choosing slice boundaries, deciding what belongs inside a scenario, reducing coupling between scenarios, or comparing vertical slices with application-wide layers. Do not invoke for routine UI styling or an isolated implementation detail with no architecture decision.
---

# Vertical Slice Architecture

Adapted from Jimmy Bogard's [Vertical Slice Architecture](https://www.jimmybogard.com/vertical-slice-architecture/) (2018). This is an independent skill based on that article, not an official skill by Bogard. The article explains architectural principles rather than prescribing a directory tree, framework, or public API convention.

## Choose the axis of change

- Start with a concrete user request or use case. Identify the UI, input, validation, data access, and business decisions that typically change together for it. Keep the relevant code close enough that the scenario can be understood and changed without traversing application-wide technical layers.
- Treat each request as a distinct use case. A read and a write may need different shapes and different amounts of modeling. Bogard uses command/query requests as an example; do not require a separate CQRS framework or two persisted models when the scenario does not need them.
- Prefer cohesion within a slice and low coupling between slices. A slice may depend directly on suitable framework or infrastructure facilities when an extra service or repository abstraction would only forward calls. Do not require the same internal layers in every slice.
- Keep code shared across slices deliberate and small. Extract a common abstraction when concrete repeated behavior or a stable domain concept warrants it; do not create application-wide service and repository layers as a prerequisite for adding a use case.
- Begin with a simple implementation when the behavior is simple. As business rules grow, refactor them into a suitable domain model or service instead of accumulating decisions in a large request handler.

## Apply to the requested scope

The article describes concerns from front end to back end, but a task may cover only one part of that path. Group the concerns within the requested scope; do not change another application or service merely to make a slice appear end to end. A slice's contents depend on its use case and technology; the article does not require the same set of files or internal layers everywhere.

## Review a design

1. Name the user request and the likely changes it causes. Which files must change together today?
2. Identify dependencies between slices. For each one, explain the concrete shared behavior that requires it and whether composition at a higher level would make ownership clearer.
3. Identify shared layers or interfaces. What current use case needs each abstraction? If it merely relays a call, consider keeping that behavior in the slice.
4. Check whether a simple transaction script still expresses the rules clearly. If not, name the business rule and the model that should own it.
5. State the cost of the chosen boundaries. Splitting a use case too finely can scatter its changes; merging unrelated requests can make every change affect the same module.

Do not treat folders named `features`, one exported function per folder, a required handler/request/validator set, or a particular DI mechanism as rules from Bogard. Evaluate the actual change boundaries and coupling in the code.
