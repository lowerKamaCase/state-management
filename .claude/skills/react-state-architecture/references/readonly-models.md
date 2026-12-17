# Read-only model APIs

Use this reference for Rule 4. These are factory return contracts inside a feature; the feature's public entry point still exports hooks. Mutation methods remain callable by design, including setters when they are intentional parts of the public contract. A read-only view must continue updating when a method changes the source. The examples below choose narrow command APIs; they do not establish a blanket ban on `setState`, updater callbacks, or other general setters. Review whether an operation bypasses actual model invariants. Readonly data types can be sufficient when runtime protection is not required.

Examples: [Effector](#effector-keep-command-inputs-separate-from-state-outputs), [MobX](#mobx-hide-the-instance-and-retain-reactive-getters), [Zustand](#zustand-return-a-separate-reader-object), [Jotai](#jotai-read-only-atom-and-a-write-only-command), [Reatom](#reatom-choose-the-api-for-the-installed-version), [RxJS](#rxjs-expose-an-observable-not-its-subject), [Redux / RTK](#redux--rtk-keep-dispatch-inside-commands), [XState](#xstate-project-state-and-let-react-own-the-actor), [TanStack Query](#tanstack-query-expose-query-data-and-domain-operations).

Each example is independent. Counters use primitive values to focus on the access boundary; object-valued models also need the nested-data protection described in Rule 4.

Readonly **values** and readonly **reactive units** solve different problems. An Effector `StoreWritable<readonly Car[]>` still accepts write wiring. A child factory must return a derived `Store`, with commands kept separately callable, so a composition factory cannot add reducers or directly write into the child's state. This boundary applies whether the composed instance is a singleton or page-owned. A writable source kept entirely inside one module does not need a derived wrapper merely because a local hook reads it. Readonly value types do not replace protection of a factory's returned units.

## Mechanisms by library

| State manager      | Read boundary                                                                                                                                                                                                                                | Write boundary and caveats                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Effector**       | `readonly($internal)` from `patronum` (since 2.2.0) returns a derived `Store<T>`. Without Patronum, use `$internal.map(value => value)`.                                                                                                     | Keep `StoreWritable`, internal events, and effects private; expose only intended command events/functions. Derived stores cannot be update targets or receive `.on`/`.reset` wiring. Objects inside the store still need immutable handling. [Patronum readonly](https://patronum.effector.dev/operators/readonly/), [Effector store](https://effector.dev/en/api/effector/store/).                                                                                                                                                                   |
| **Zustand**        | Construct a reader object with `getState`, `getInitialState`, and `subscribe`; `useStore` accepts that shape. See the complete example in `SKILL.md`.                                                                                        | For a command-only contract, keep `setState` and middleware write APIs private. Exposing `setState` is valid when general updates are intentional and public state has readonly data types; commands may remain inside state. `ReadonlyStoreApi` is an internal type in Zustand's React implementation, so define a local `Pick<StoreApi<T>, ...>` instead of assuming it is exported. Returning the original store under that type does not remove its setters. [useStore implementation](https://github.com/pmndrs/zustand/blob/main/src/react.ts). |
| **MobX**           | Private observable fields plus getter-only computed values; a factory can return a separate facade with live getters and bound commands.                                                                                                     | `private` is a TypeScript modifier, not a MobX annotation. `makeObservable<Model, 'field'>` allows annotating a TS-private field. Keep the instance inside the factory for runtime hiding; `enforceActions` is a diagnostic, not access control. Getters must not leak mutable backing collections. [Observable state](https://mobx.js.org/observable-state.html), [enforceActions](https://mobx.js.org/configuration.html#enforceactions).                                                                                                           |
| **Jotai**          | Return a derived read-only `atom(get => get(internalAtom))`.                                                                                                                                                                                 | Keep the primitive writable atom and store write access inside the model/hook adapter. Expose domain commands, optionally implemented with write-only atoms. A primitive atom merely typed as `Atom<T>` is still writable at runtime. Expose a setter only when updating that state is part of the intended hook contract. [Atom kinds and signatures](https://jotai.org/docs/core/atom).                                                                                                                                                             |
| **Reatom**         | In v3, `internalAtom.pipe(readonly)` from `@reatom/lens` removes the callable update interface; alternatively derive `atom(ctx => ctx.spy(internalAtom))`. For the newer API with separate `computed`, use `computed(() => internalAtom())`. | Keep mutable atoms and attached mutation helpers private; expose selected actions. Check the installed API: v3 uses `ctx` and callable mutable atoms; the newer API separates `atom` and `computed` and uses `.set`. [v3 readonly](https://v3.reatom.dev/package/lens/#readonly), [v3 core](https://v3.reatom.dev/package/core), [Newer core API](https://reatom.github.io/reatom/reference/core/).                                                                                                                                                   |
| **RxJS**           | Return `subject.asObservable()` instead of the `Subject`/`BehaviorSubject`.                                                                                                                                                                  | Only commands call `next`; lifecycle ownership controls `error`/`complete`. A type cast to `Observable<T>` leaves the subject's methods on the object. Emitted objects are not automatically immutable. [Subject.asObservable](https://rxjs.dev/api/index/class/Subject#asObservable).                                                                                                                                                                                                                                                                |
| **Redux / RTK**    | Expose selectors or a facade with `getState` and `subscribe`; keep the full store at the infrastructure/Provider boundary.                                                                                                                   | Commands dispatch specific actions internally. Expose only the intended action surface; keep reducer replacement and unrelated store access private. Generic dispatch is acceptable when that action surface is deliberately public. Redux already requires immutable state updates, but that convention alone does not hide mutation capabilities. React Redux's Provider still needs the actual store internally. [Store API](https://redux.js.org/api/store).                                                                                      |
| **XState**         | Expose selected snapshot data or a facade delegating `getSnapshot` and `subscribe`.                                                                                                                                                          | Keep the full actor and its lifecycle under the owner; wrap selected `send` events in named commands. A raw actor reference exposes messaging, and snapshots may contain child actor refs: project only the data the consumer needs. Preserve method binding in facade delegates and never mutate snapshot context. [XState v5 actors](https://dev.stately.ai/docs/xstate/v5/actors).                                                                                                                                                                 |
| **TanStack Query** | Return selected query data/status through the feature hook with readonly data types; no extra client store is required.                                                                                                                      | Expose named mutation/refetch operations. Expose cache setters only for intentionally supported updates; do not accidentally grant write access to unrelated features through `QueryClient`. Cache updates stay in the owning feature or composition layer (Rule 2); cached objects must not be mutated in place. The shared client is infrastructure, not a security boundary. [Immutable cache updates](https://tanstack.com/query/latest/docs/framework/react/guides/updates-from-mutation-responses#immutability).                                |

## Effector: keep command inputs separate from state outputs

```ts
import { createEvent, createStore } from 'effector';
import { readonly } from 'patronum';

function createCounterModel() {
  const increment = createEvent();
  const $internal = createStore(0).on(increment, (count) => count + 1);
  return { $count: readonly($internal), increment };
}
```

The owning hook retains this model with lazy `useState` and uses `useUnit` to bind its store and command to the active scope. Do not apply `readonly` to `increment`: it is intentionally a callable command. Use it for an outgoing notification event only when consumers should observe that event but must not trigger it. Keep internal replacement events private unless replacing that state is an intentional public operation.

### Composition: four child factories with protected state

This is the boundary illustrated by `frontend/src/effector-page-model/model`: the page factory calls factories for filters, sort, pagination, and the list. Each child returns derived stores plus its intended commands. The pagination factory owns how page state changes:

```ts
import { createEvent, createStore } from 'effector';

export function createPaginateCarsModel() {
  const pageChanged = createEvent<number>();
  const pageSizeChanged = createEvent<number>();
  const $internal = createStore<Readonly<{ page: number; pageSize: number }>>({
    page: 1,
    pageSize: 10,
  })
    .on(pageChanged, (state, page) => ({ ...state, page }))
    .on(pageSizeChanged, (state, pageSize) => ({ ...state, pageSize }));

  return {
    $page: $internal.map((state) => state), // Or readonly($internal).
    pageChanged,
    pageSizeChanged,
  };
}
```

The page factory reads the children's stores to build query parameters and coordinates their commands. The other three factories are the implementations in the same example directory: filters expose `$filters`/`filtersChanged`/`filtersReset`, sort exposes `$sort`/`sortChanged`, and `createCarsListModel()` takes no arguments and returns read-only result/status stores plus `fetchCarsFx`. That effect accepts plain query parameters when invoked. The list factory receives no sibling stores or refresh clocks; their wiring belongs to the page.

```ts
import { combine, createEvent, sample } from 'effector';
import { createCarsListModel } from './create-cars-list-model';
import { createFilterCarsModel } from './create-filter-cars-model';
import { createPaginateCarsModel } from './create-paginate-cars-model';
import { createSortCarsModel } from './create-sort-cars-model';

export function createCarsPageModel() {
  const filterModel = createFilterCarsModel();
  const sortModel = createSortCarsModel();
  const paginateModel = createPaginateCarsModel();
  const listModel = createCarsListModel();

  // The parent decides WHEN to reset; the child owns HOW its state changes.
  sample({
    clock: [
      filterModel.filtersChanged,
      filterModel.filtersReset,
      sortModel.sortChanged,
    ],
    fn: () => 1,
    target: paginateModel.pageChanged,
  });

  const $queryParams = combine(
    filterModel.$filters,
    sortModel.$sort,
    paginateModel.$page,
    (filters, sort, page) => ({ ...filters, ...sort, ...page }),
  );
  const refreshRequested = createEvent();
  sample({
    clock: [
      filterModel.filtersChanged,
      filterModel.filtersReset,
      sortModel.sortChanged,
      paginateModel.pageChanged,
      paginateModel.pageSizeChanged,
      refreshRequested,
    ],
    source: $queryParams,
    target: listModel.fetchCarsFx,
  });

  return { filterModel, sortModel, paginateModel, listModel, refreshRequested };
}
```

The following alternatives are forbidden in the parent and fail type checking because `$page` is a derived `Store`, not a `StoreWritable`:

```ts
// Wrong: distributing the child's reducer logic into its caller.
paginateModel.$page.on(filterModel.filtersChanged, (state) => ({
  ...state,
  page: 1,
}));

// Wrong: replacing the child's state without its command.
sample({
  clock: filterModel.filtersChanged,
  fn: () => ({ page: 1, pageSize: 10 }),
  target: paginateModel.$page,
});
```

With a writable return value, both operations would be possible even if only hooks were exported to React. With a derived return value, the page must use `pageChanged`; `is.targetable(paginateModel.$page)` is false. The parent still owns coordination rules such as "changing filters resets pagination". Child reducers, validation, and request state transitions stay in their respective factories. The list factory may expose an effect as an intentional loading command; that does not make its result/status stores writable or authorize the caller to replace its implementation.

The owning React adapter uses `useUnit` to read stores and bind commands to the active scope. It retains the composed instance according to its intended lifetime; composition does not require making a singleton dynamic. These read-only units protect the update API, while readonly value types protect array/object access at compile time. Neither freezes nested data at runtime.

## MobX: hide the instance and retain reactive getters

```ts
import { action, computed, makeObservable, observable } from 'mobx';

class CounterModel {
  private value = 0;

  constructor() {
    makeObservable<CounterModel, 'value'>(this, {
      value: observable,
      count: computed,
      increment: action.bound,
    });
  }

  get count() {
    return this.value;
  }

  increment() {
    this.value += 1;
  }
}

function createCounterModel() {
  const internal = new CounterModel();
  return {
    get count() {
      return internal.count;
    },
    increment: internal.increment,
  };
}
```

An `observer` component reads `model.count` during render. The getter delegates to the observable instance without exposing it; returning `{ count: internal.count }` from the factory would capture a stale value. A collection getter needs an immutable projection or appropriate read-only view as well. TypeScript `private` alone is not runtime privacy; ordinary `makeObservable` annotations do not support ECMAScript `#fields`. Use the separate facade above, or verify decorator support before choosing private observable accessors.

The same contract applies when the caller is another factory/class. In `frontend/src/mobx-page-model/model`, `CarsPageStore` creates four child stores. It reads `paginateStore.page` and calls `paginateStore.setPage(1)` after `filterStore.setFilters(patch)`; it cannot assign `paginateStore.page` or access the private `_page` field through TypeScript. The child owns the state transition, and the page owns coordination. See the [MobX composition example in the main skill](../SKILL.md#advanced-composing-several-models-that-belong-to-the-same-feature). The parent's `private readonly` child reference alone would not provide this protection; the child's getters and private state do.

## Zustand: return a separate reader object

```ts
import { useState } from 'react';
import { createStore, useStore } from 'zustand';

function createCounterModel() {
  const internal = createStore<number>()(() => 0);
  return {
    store: {
      getState: internal.getState,
      getInitialState: internal.getInitialState,
      subscribe: internal.subscribe,
    },
    increment: () => internal.setState((count) => count + 1, true),
  };
}

export function useCounterModel() {
  const [model] = useState(() => createCounterModel());
  const count = useStore(model.store);
  return { count, increment: model.increment };
}
```

The returned `store` has no `setState`, including at runtime. `useStore` can subscribe to this reader directly. The object-valued example in `SKILL.md` additionally demonstrates immutable replacement snapshots. Do not spread `internal` into the reader: that would copy its write methods too.

## Jotai: read-only atom and a write-only command

```ts
import { atom, createStore, useAtomValue, useSetAtom } from 'jotai';
import { useState } from 'react';

function createCounterModel() {
  const internal = atom(0);
  const countAtom = atom((get) => get(internal));
  const incrementAtom = atom(null, (_get, set) => {
    set(internal, (count) => count + 1);
  });
  return { countAtom, incrementAtom };
}

export function useCounterModel() {
  const [model] = useState(() => createCounterModel());
  const [scope] = useState(() => createStore());
  const count = useAtomValue(model.countAtom, { store: scope });
  const increment = useSetAtom(model.incrementAtom, { store: scope });
  return { count, increment };
}
```

`countAtom` has no write function; `incrementAtom` is deliberately writable but only implements the increment command. The hook keeps its per-instance [Jotai store](https://jotai.org/docs/core/store) private and binds both atoms to it. When several components share this model, share the owning hook's result or use a feature Provider; do not create an independent instance in each consumer.

## Reatom: choose the API for the installed version

For **v3**, use the native `readonly` helper when `@reatom/lens` is available:

```ts
import { action, atom } from '@reatom/core';
import { readonly } from '@reatom/lens';

function createCounterModel() {
  const internal = atom(0, 'counter.internal');
  const countAtom = internal.pipe(readonly);
  const increment = action((ctx) => {
    internal(ctx, (count) => count + 1);
  }, 'counter.increment');
  return { countAtom, increment };
}
```

Without `@reatom/lens`, replace the `countAtom` declaration with `const countAtom = atom(ctx => ctx.spy(internal), 'counter.read');` and omit the helper import. Both variants keep the callable mutable atom private. The owning React adapter reads `countAtom` and binds `increment` to the same `ctx`; do not create a new context for each command. See [v3 readonly](https://v3.reatom.dev/package/lens/#readonly) and [v3 core](https://v3.reatom.dev/package/core).

For the **newer API with separate `computed` and `.set`**, the equivalent factory is:

```ts
import { action, atom, computed } from '@reatom/core';

function createCounterModel() {
  const internal = atom(0, 'counter.internal');
  const count = computed(() => internal(), 'counter.read');
  const increment = action(() => {
    internal.set((value) => value + 1);
  }, 'counter.increment');
  return { count, increment };
}
```

`count` is a computed reader with no `.set`; only `increment` closes over the mutable atom. Retain the factory result with lazy `useState` in the owning hook and use the React adapter for the installed version. These two examples target different APIs and must not be mixed. [Newer core API](https://reatom.github.io/reatom/reference/core/).

## RxJS: expose an observable, not its subject

```ts
import { useState, useSyncExternalStore } from 'react';
import { BehaviorSubject } from 'rxjs';

function createCounterModel() {
  const internal = new BehaviorSubject(0);
  const count$ = internal.asObservable();
  const store = {
    getSnapshot: () => internal.getValue(),
    getServerSnapshot: () => 0,
    subscribe: (notify: () => void) => {
      const subscription = count$.subscribe(() => notify());
      return () => subscription.unsubscribe();
    },
  };
  return {
    count$,
    store,
    increment: () => internal.next(internal.getValue() + 1),
  };
}

export function useCounterModel() {
  const [model] = useState(() => createCounterModel());
  const count = useSyncExternalStore(
    model.store.subscribe,
    model.store.getSnapshot,
    model.store.getServerSnapshot,
  );
  return { count, increment: model.increment };
}
```

`count$` has no `next`, `error`, or `complete` API. The adapter returns the current primitive snapshot and releases each subscription when React unsubscribes. This local subject owns no external resources and can be collected after its owner and subscribers release it. For timers, sockets, or upstream subscriptions, add effect-owned setup/cleanup; do not complete a retained subject in an effect cleanup if Strict Mode will subscribe to it again.

## Redux / RTK: keep dispatch inside commands

This example creates a **standalone store per owning hook**, not a slice awaiting registration in an application-wide store. `configureStore({ reducer: slice.reducer })` already installs the slice reducer as this store's root reducer.

```ts
// counter-model.ts
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { useState, useSyncExternalStore } from 'react';

function createCounterModel() {
  const slice = createSlice({
    name: 'counter',
    initialState: 0,
    reducers: {
      increment: (count) => count + 1,
    },
  });
  const internal = configureStore({ reducer: slice.reducer });
  const initialSnapshot = internal.getState();
  return {
    store: {
      getState: internal.getState,
      getServerSnapshot: () => initialSnapshot,
      subscribe: internal.subscribe,
    },
    increment: () => {
      internal.dispatch(slice.actions.increment());
    },
  };
}

export function useCounterModel() {
  const [model] = useState(() => createCounterModel());
  const count = useSyncExternalStore(
    model.store.subscribe,
    model.store.getState,
    model.store.getServerSnapshot,
  );
  return { count, increment: model.increment };
}
```

```tsx
// Counter.tsx
import { useCounterModel } from './counter-model';

export function Counter() {
  const { count, increment } = useCounterModel();
  return <button onClick={increment}>Count: {count}</button>;
}
```

The hook retains one model per mounted owner. `useSyncExternalStore` subscribes to the reader and releases the subscription on unmount; `increment` dispatches internally. The primitive snapshot stays stable between changes. `getServerSnapshot` captures the initial value (`0` here); if using server-provided initial data, initialize the server and client models with the same serialized value. Each `Counter` gets independent state. To share it among children, call the hook once in their owner and pass its result through props or a feature context. [React subscription contract](https://react.dev/reference/react/useSyncExternalStore).

**No global reducer registration or React Redux Provider is needed for this standalone example.** The slice reducer is already connected to `internal`, and subscriptions use React directly. There is no global slice to remove on unmount; the local store can be collected once references and subscriptions are released. Clean up any additional middleware resources explicitly. The facade exposes neither `dispatch` nor `replaceReducer`. [RTK configureStore](https://redux-toolkit.js.org/api/configureStore).

**If the feature is meant to use an existing application-wide Redux store**, register its reducer there instead, for example `configureStore({ reducer: { counter: counterSlice.reducer } })` at the composition root (or inject it using the application's existing mechanism). Do not also create a standalone store in the feature hook: that would produce two separate states. In that architecture, the feature hook reads `state.counter` with `useSelector` and returns named command callbacks wrapping `useDispatch`; both hooks use the store supplied by the owning Provider. In this narrow contract, generic dispatch stays inside the feature hook. Unmounting a consumer does not remove that state from the application store. [React Redux hooks](https://react-redux.js.org/api/hooks).

## XState: project state and let React own the actor

```ts
import { useActorRef } from '@xstate/react';
import { useState, useSyncExternalStore } from 'react';
import { assign, setup, type ActorRefFrom } from 'xstate';

// Reusable logic is static; the live actor is created per owning hook.
const counterMachine = setup({
  types: {
    context: {} as { count: number },
    events: {} as { type: 'increment' },
  },
}).createMachine({
  context: { count: 0 },
  on: {
    increment: {
      actions: assign({ count: ({ context }) => context.count + 1 }),
    },
  },
});

function createCounterModel(actor: ActorRefFrom<typeof counterMachine>) {
  return {
    store: {
      getSnapshot: () => actor.getSnapshot().context.count,
      getServerSnapshot: () => 0,
      subscribe: (notify: () => void) => {
        const subscription = actor.subscribe(() => notify());
        return () => subscription.unsubscribe();
      },
    },
    increment: () => actor.send({ type: 'increment' }),
  };
}

export function useCounterModel() {
  const actor = useActorRef(counterMachine);
  const [model] = useState(() => createCounterModel(actor));
  const count = useSyncExternalStore(
    model.store.subscribe,
    model.store.getSnapshot,
    model.store.getServerSnapshot,
  );
  return { count, increment: model.increment };
}
```

The factory adapts an owner-supplied actor to a reader and one command. It does not expose `send`, `start`, `stop`, mutable context, or child actors. Delegating through closures preserves actor method binding. [`useActorRef`](https://stately.ai/docs/xstate/v5/xstate-react) manages the actor lifecycle, so the factory never starts it during render. The server snapshot is `0` because this example always starts at `0`; with hydrated initial data, use the matching server value.

## TanStack Query: expose query data and domain operations

```ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

type CounterApi = {
  load: (id: string, signal: AbortSignal) => Promise<number>;
  increment: (id: string) => Promise<number>;
};

export function useCounterModel(id: string, api: CounterApi) {
  const client = useQueryClient();
  const key = ['counter', id] as const;
  const query = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => api.load(id, signal),
  });
  const mutation = useMutation({
    mutationFn: (counterId: string) => api.increment(counterId),
    onSuccess: (count, counterId) => {
      client.setQueryData(['counter', counterId], count);
    },
  });
  return {
    count: query.data,
    isPending: query.isPending,
    isIncrementing: mutation.isPending,
    loadError: query.error,
    incrementError: mutation.error,
    increment: () => mutation.mutate(id),
    reload: () => query.refetch(),
  } as const;
}
```

Here the hook is the model boundary; TanStack Query already owns the reactive cache, so no additional factory/store is needed. The injected API defines only domain operations. This one feature owns both the counter query and mutation, so updating its own key is allowed by Rule 2. The success handler uses the mutation's `counterId`, so a response for an earlier ID cannot be written into the currently displayed ID's key. Other features' reactions belong in composition callbacks. `as const` supplies a readonly TypeScript contract, not runtime freezing; the exposed counter value is a primitive. This example keeps `QueryClient` and general cache setters private because its public operations are increment and reload. [Mutation callbacks](https://tanstack.com/query/latest/docs/framework/react/reference/useMutation).

## Review the actual boundary

Check that intended mutation methods still update subscribed consumers and that consumers cannot bypass actual model invariants. A general setter is not a defect if it belongs to the intended contract; readonly data and permitted setters can coexist. Inspect the returned object and nested values, not just its declared type. Native derived stores, `asObservable`, and custom facades restrict the supported API; they do not promise deep immutability or protection against deliberate access to library internals. Keep snapshots stable between updates and retain the original lifecycle/cleanup behavior.
