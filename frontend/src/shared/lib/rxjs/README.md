# RxJS shared hooks

`useRxjsResource` and `useRxjsAction` use a private `BehaviorSubject` for each
mounted consumer and bridge it to React with `useBehaviorSubject`. Resource
requests are versioned so stale responses cannot overwrite newer data. Actions
expose `mutate`, `mutateAsync`, pending/error state, and an optional `onSuccess`
callback.
