# Effector + Clean Architecture

The tab has the same car catalog, CRUD dialogs, and preparation tasks as the FSD and Atomic Design tabs. Its difference is the direction of source dependencies:

The creator can copy editable fields from a car found through the injected
repository before creating a new car. `CarCreator` and `CarEditor` are separate
presentation components; the editor has no picker or creation dependency.

```text
domain ← application/ports ← presentation
                  ↑
         infrastructure/http

index.tsx connects the HTTP implementations to the presentation page.
```

`domain` contains framework-free car and task types. `application/ports` defines the operations the UI needs. `presentation` uses those contracts and owns Effector resource/action hooks and UI; it never imports HTTP code. `infrastructure/http` implements the contracts and validates API responses before returning typed data. Only `index.tsx` imports both sides and injects the implementations.

List parameters and dialog mutations live with their mounted components. Resource keys start with `effector-clean-architecture` to isolate this tab's requests. The page passes a refresh callback to the task dialog; successful task mutations refresh both the task list and car counters through `onSuccess`.

This CRUD example has no separate use-case wrappers: they would only repeat repository calls without adding a rule or behavior.
