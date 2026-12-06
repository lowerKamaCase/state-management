# Scoped Jotai models

`useJotaiResource` and `useJotaiAction` create a new Jotai store and atom for each mounted hook. They pass that store explicitly to `useAtom`, following the existing dynamic Jotai example in this project. The atom and store stay private to the hook; consumers receive state and commands only. An obsolete resource request cannot overwrite a newer result.

Jotai [supports dynamically created atoms](https://jotai.org/docs/core/atom) and [explicit stores](https://jotai.org/docs/core/store). Passing `{ store }` directly to a hook scopes this example without wrapping each consumer in a Provider.
