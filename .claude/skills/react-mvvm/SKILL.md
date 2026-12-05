---
name: react-mvvm
description: Design or review React features using Model–View–ViewModel. Use when separating data and domain behavior from presentation state and rendering, especially when the same feature may use different state managers. Do not invoke for routine visual styling with no responsibility-boundary decision.
---

# MVVM for React

This is an independent React adaptation of the [Flutter team's architecture skill](https://github.com/flutter/agent-plugins/blob/main/skills/flutter-apply-architecture-best-practices/SKILL.md) and its [architecture guide](https://docs.flutter.dev/app-architecture/guide). It is not an official Flutter skill. Apply only the Model–View–ViewModel separation described there. Flutter's widgets, `ChangeNotifier`, `Listenable`, mandatory repository/service classes, and prescribed directory tree are implementation choices in that ecosystem, not requirements of this skill.

## Responsibilities

- **Model:** Own application data, access to its source, and domain operations or rules relevant to the feature. An API adapter, state-manager model, repository, or other source can fulfill this role. Add an abstraction only when it serves a concrete boundary or reuse need.
- **ViewModel:** Turn Model data into state the View can render. Own presentation state, such as a selected item, editable form draft, loading and error presentation, and commands for user actions. Coordinate Model operations without making the View know their implementation. In React, a hook is one possible ViewModel; a class is not required.
- **View:** Render the ViewModel's state and forward user events to its commands. Keep layout, animation, and simple conditional rendering here. Do not place data fetching, domain decisions, or presentation-state transitions in the View.

Treat a View as the rendered feature, which may contain several React components. It need not correspond to one component or an entire page. Keep the Model independent of the View; choose the state manager and dependency wiring according to the surrounding application, not this skill.

## Apply the separation

1. Name the user interaction and the data it needs. Identify which data comes from the Model and which state exists only to support this View.
2. Define what the View reads and which commands it can call. Give the ViewModel responsibility for mapping Model data to that contract.
3. Keep the chosen data or state-management technology behind the Model/ViewModel boundary as far as the current use case needs. Do not require React Query or any other library merely to demonstrate MVVM.
4. Compose the Model, ViewModel, and View where their lifetime and dependencies are clear. A repository, domain layer, or mapping type is optional when it solves an observed problem.

For example, when a create-car form lets a user select an existing car as a starting point, the Model supplies cars and the create operation; the ViewModel copies the selected car's editable fields into a new draft and handles later edits and submission; the View renders the selector and form. Do not copy the existing car's identity into the new car or overwrite the user's subsequent edits when source data refreshes.

## Review questions

- Does the View receive render-ready state and commands, or does it know how to query and mutate the data source?
- Does the ViewModel own only presentation decisions and coordination, or has it absorbed domain rules that belong in the Model?
- Can the Model implementation change without rewriting the View? Identify the exact imports or contracts that make this true or false.
- Is each extra layer or interface needed by a current scenario, or does it merely relay a call?

MVVM does not determine feature folders, public slice exports, state-manager lifecycle, or the application's dependency rules. Apply those rules from their own project skills when relevant.
