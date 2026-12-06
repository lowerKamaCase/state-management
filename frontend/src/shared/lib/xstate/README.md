# XState adapters

`useXstateResource` and `useXstateAction` are component-scoped XState adapters.
Each hook creates and owns its machine through `useMachine`; actors are never
shared at module scope. Resource requests use versioned responses so an older
request cannot overwrite a newer one. Action hooks expose both `mutateAsync`
and the fire-and-forget `mutate` API, plus pending and error state.
