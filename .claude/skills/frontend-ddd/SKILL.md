---
name: frontend-ddd
description: Apply Eric Evans' DDD definitions to frontend domain modeling. Use when deciding domain language and boundaries, distinguishing DDD entities from FSD entities, modeling business rules, or reviewing integration between different domain models. Do not invoke for routine UI layout or API wiring with no domain decision.
---

# Frontend DDD

This is an independent frontend adaptation of Eric Evans' [_Domain-Driven Design Reference: Definitions and Pattern Summaries_ (2015)](https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf), published by Domain Language, Inc. under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). It is not an official skill by Eric Evans. Use the reference for the original definitions; the frontend guidance below is an application of those definitions, not a quotation from the book.

## Start with the domain

1. Describe a real user scenario in the words of the people who do the work. Identify their terms, decisions, rules, and exceptions. Mark unconfirmed inferences as hypotheses; continue useful work when a domain expert is unavailable.
2. Identify the core domain: the part where business-specific knowledge creates the most value. Invest modeling effort there. Keep straightforward CRUD straightforward unless a rule or competing model warrants more structure.
3. Use a ubiquitous language within each bounded context. When a term changes meaning across workflows or teams, state both meanings and mark the boundary. Rename code when the model's language changes.
4. When multiple models exist, map the current contexts and their points of contact before proposing new boundaries. Record who maintains each model and how information crosses the boundary. A route, API endpoint, database table, React component, or FSD slice is not automatically a bounded context.
5. Keep code, tests, and conversations aligned with the model as it changes. Record confirmed terms and rules in existing project domain documentation when they will matter to later work; do not make a new documentation format mandatory. When a business rule or term changes, update the relevant names and behavior together; a diagram alone is not the model.

## Choose concepts by their meaning

| Concept        | Use it when                                                                                           | Do not infer it from                                            |
| -------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Entity         | Identity and continuity matter despite changing attributes. Define what makes two instances the same. | A database ID or an FSD `entities/` folder alone.               |
| Value Object   | Meaning comes from attributes and related rules; identity is irrelevant. Prefer immutable values.     | A TypeScript `type` or small object alone.                      |
| Aggregate      | Several domain objects must obey a shared invariant within a consistency boundary; identify its root. | A nested API response or UI component tree.                     |
| Domain Event   | A past business occurrence matters to domain participants or later decisions.                         | `onSuccess`, a click, cache invalidation, or a framework event. |
| Domain Service | A meaningful domain operation does not naturally belong to an entity or value object.                 | Every function that calls an endpoint.                          |
| Repository     | Domain-facing access to aggregates needs a distinct abstraction.                                      | Every `fetch` wrapper or React Query hook.                      |

An FSD `entity` is a frontend code-organization term. It need not be a DDD Entity; neither term determines the other. Likewise, a backend table's ID does not prove that the frontend needs a behavioral entity class.

## Apply the model at frontend boundaries

- Keep business terms and rules separate from transport shapes, rendering, and framework state. A DTO can stay a DTO. Create a mapping when API and frontend models have different meanings, names, or invariants; do not add one merely because a pattern exists.
- When integrating another bounded context, choose the relationship deliberately. A small shared kernel requires coordinated changes; conforming to an upstream model saves translation at the cost of local freedom; an anticorruption layer protects a distinct local model by translating at the boundary. A published interchange format can serve several consumers. A direct API type is reasonable when the frontend intentionally conforms and the meanings agree. Shared types are not inherently a coupling violation; shared _meaning that is falsely assumed identical_ is the risk.
- The backend may be authoritative for an invariant while the frontend reflects it for interaction and feedback. Do not claim the client enforces a business invariant merely because a form validates it.
- Let the domain explain module names and responsibilities, but choose React hooks, FSD layers, Atomic components, and dependency direction using the project's architecture rules. DDD does not prescribe a React folder hierarchy or require a rich client-side object model.

## Review a proposed design

For each new domain abstraction, answer briefly:

1. Which concrete scenario and business rule require it? Which terms are confirmed, and which are hypotheses?
2. Where does this model's meaning apply? If another model exists, where do they meet?
3. Is the object an entity, value object, aggregate, event, or simply a read/transport shape? What evidence supports that choice?
4. Which data crosses into another model, and is translation needed?
5. What complexity does the abstraction remove now? If there is no evidence, keep the simpler design and name the uncertainty.

Example for this project: `Car` has an ID in the API, but the catalog's list row may only be a read projection. `PreparationTask` has a status, but a status update does not by itself prove that it is a separate aggregate or bounded context. First establish who owns the preparation rules and what must remain consistent; then choose boundaries. Do not derive them from the `car` and `preparation-task` folders.

For state-model lifecycle, hook facades, and cross-feature wiring, also follow the project's `react-state-architecture` skill. For FSD or Atomic folder placement, follow the corresponding skill. Resolve conflicting advice by checking the observed domain rule and the user's stated architecture constraints.
