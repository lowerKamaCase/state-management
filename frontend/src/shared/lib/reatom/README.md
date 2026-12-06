# Scoped Reatom models

`useReatomResource` and `useReatomAction` create private Reatom atoms for each mounted hook. Atoms are created with `useState`, subscribed with `useAtom`, and updated through the mounted Reatom context from `useCtx`; consumers receive state and commands only. Obsolete resource requests cannot overwrite newer results.

The seven Reatom architecture variants use these adapters for HTTP and IndexedDB resources and mutations. Their models export hooks only, with no module-level state or cross-architecture imports.
