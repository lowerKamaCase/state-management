---
name: react-state-architecture
description: 'Apply four rules to React state models: entity isolation, composition through components/hooks, lifetimes matched to data ownership, and encapsulation through read-only stores plus explicit commands. Use automatically when writing, reviewing, or refactoring stores, model factories, atoms, slices, or feature data layers; wiring independent features; choosing singletons versus page-scoped models and props versus Providers; or discussing DI, coupling, God stores, and lifecycle leaks. Covers Effector, Zustand, MobX, Redux/RTK, Jotai, XState, Reatom, RxJS, and TanStack Query, including requests that name no library.'
---

# React state management architecture

Apply these four rules regardless of which state manager the project uses. Translate the library mechanics for creation, subscription, updates, and cleanup while preserving the same model boundaries.

## Rule 1 — Isolation: one store, one entity

A model represents one domain entity or cohesive responsibility (a car, a user, a cart, application theme). A God object / God store accumulates unrelated responsibilities and lets them reach into each other's internals. Judge these model boundaries separately from lifetime: a focused global singleton is valid. A shared Redux root store can host separate feature slices; the physical number of stores alone does not determine coupling.

When writing a new store: name it after the entity it owns, and resist the urge to add "just one more field" that belongs to a different entity. When reviewing one: if the store's name doesn't describe a single responsibility, or it's accumulating unrelated fields, split it.

## Rule 2 — Low coupling: compose independent features through components/hooks

**Do not import another independent feature's live model or internals into a model.** Compose independent features through components/hooks. Within one feature, a composition factory may import and call child factories (or construct child classes), provided it uses their read-only state and intentional commands. See the composition example below. Child models must not import each other or their parent.

When one feature's action needs to affect another feature's data (a table that must refresh after an import button succeeds, a modal whose data depends on another store), the connection is made **in a component**, via props — a small, explicit contract — never by one model reaching into another.

```tsx
// The contract: a plain props type, no state-manager types leak into it.
type ImportButtonProps = {
  onSuccess: () => void;
  params: Record<string, string>;
};

// The wiring lives in the component that knows about both features.
// ImportButton and the table never know about each other.
function OrdersTableWidget() {
  const { refetch } = useTableData();
  const params = useImportParams();
  return (
    <Table
      headerButtons={[<ImportButton onSuccess={refetch} params={params} />]}
    />
  );
}
```

### TanStack Query: a mutation must not own another feature's cache key

A shared `QueryClient` is useful, but a mutation hook can still couple itself to a particular list by calling `invalidateQueries({ queryKey: ['cars', params] })` internally. This is a cross-feature dependency when the list owns that key: changing the list key or using the mutation beside a different list now requires changing the mutation hook.

Let the component or composition hook that owns both features choose the reaction. Pass `onSuccess` or `onError` into the mutation hook, and call it when the mutation settles. The caller can pass `list.refetch` or a callback that calls `queryClient.invalidateQueries` for the appropriate key. The mutation knows only the callback contract, not which query it refreshes. This is dependency inversion.

```tsx
function CarsPage({ params }: { params: CarsListParams }) {
  const list = useCarsList(params);
  const create = useCreateCar({
    onSuccess: () => {
      void list.refetch();
    },
  });
  // Render the list and the create form using these two feature hooks.
}
```

Invalidating a key inside a hook is fine when that hook owns the query and mutation as one cohesive feature or maintains its own cache invariant. Check who owns the key before moving invalidation.

**The feature's React entry point exports hooks — never live stores, units, atoms, signals, or class instances.** Internal model modules may export factories/classes for composition within that feature. Their returned instances expose read-only state plus intentional commands under Rule 4. Keep the composed instance with its owner (module scope for an intentionally static model, or lazy `useState` for a component-owned model), and expose it to UI consumers through hooks.

```ts
// store.ts — the pattern for every state manager in this list
const $filters = createStore(defaultFilters); // or: atom(), create(), makeAutoObservable instance, etc.
// ⛔ export { $filters }        — never do this
// ✅ export function useFilters() { return useUnit($filters); }
```

Why this specific rule earns its keep: React requires every hook to be called synchronously during render (Rules of Hooks). That means any composition built from hooks is always reachable by "go to definition" (Ctrl+Click / F12) starting from a rendered component — open the component, jump to the hook, see what it pulls in. A tangle of hooks is a _discoverable_ problem. A tangle of models importing each other directly is an _invisible_ one — it lives in a parallel import graph that nobody walks until something breaks and someone goes hunting file by file. Exporting only hooks doesn't make bad composition impossible; it makes it visible from the component tree instead of hidden in the model layer. (This traceability benefit does erode if a composition hook gets extracted somewhere generic and reused everywhere — but the structural rule still holds.)

When reviewing existing code, distinguish an import of an independent feature's live state/internals from an import of a child factory used for composition within the same feature. The latter is intentional; review the child's return contract instead of banning the import.

## Rule 3 — Lifecycle: match the model's lifetime to the data it owns

**A global singleton store is not an anti-pattern.** Use it when the data must remain available across page changes, tab changes, or the unmounting of individual consumers. Application theme is a typical example: leaving a page must not reset the chosen theme. Authentication state, application settings, and other deliberately retained data can have the same lifetime. A singleton keeps one shared instance alive for that intended scope; do not replace a justified singleton with page-local instances merely to avoid global state.

**A page-specific model should live with its page** when its data is only needed there and has no purpose after leaving. Create it in the page owner (or a Provider mounted with that page), retain the selected instance with lazy `useState`, and release external subscriptions/resources when the owner unmounts. Choose a longer-lived owner only when retaining the data after leaving is an actual requirement. Global visibility and long lifetime do not excuse cross-feature coupling or writable state leaks: Rules 1, 2, and 4 still apply.

### Sharing a page model: props or Provider

Pass the page model's data and commands through props when this is straightforward. **If many components within the page need the same model and passing props through intermediate components would cause props drilling, use a page-scoped Provider.** Create one instance in the owner and let consumer hooks access that same instance through context. Do not call a model-creating hook separately in every consumer, and do not promote the model to a global singleton merely to avoid props drilling. [React: passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context).

The Provider distributes the instance; its owner determines the lifetime. Wrapping a module-level singleton in a Provider does not make it page-local. Mount the owner with the page and expose only read-only state plus explicit commands through props/context. Provider components belong to the composition layer; consumers still access the model through hooks rather than importing a raw store. If routing or tab handling keeps a page mounted but hidden, its model also remains alive; choose unmounting or explicit reset/cleanup if leaving must end that lifetime. [React: preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state).

The following are two alternative implementations. Both use a private `ModelContext`, a `createModel()` factory returning read-only state plus commands, and a `Content` component whose descendants access the model through a context-consuming hook.

**Module-level singleton passed through a Provider:**

```tsx
const model = createModel();

function Page() {
  return (
    <ModelContext.Provider value={model}>
      <Content />
    </ModelContext.Provider>
  );
}
```

Unmounting `Page` removes its Provider, but the module still retains `model`. Mounting the page again reuses that instance and its existing data; concurrent page instances also share it. This is appropriate when that shared lifetime is intentional. The Provider only controls which descendants receive the instance.

**Model created and retained by the page owner:**

```tsx
import { useState } from 'react';

function Page() {
  const [model] = useState(() => createModel());

  return (
    <ModelContext.Provider value={model}>
      <Content />
    </ModelContext.Provider>
  );
}
```

Each mounted page owns an independent instance, shared by its descendants through the Provider. Ordinary re-renders retain it; unmounting and later mounting the page creates a new instance. Release external subscriptions/resources on unmount, and the old model can be collected once nothing retains it. Keep initialization safe to repeat and discard as explained below. The same ownership pattern works when creation is moved into a dedicated Provider component mounted with the page.

The anti-pattern to watch for is a global key-value store where entries pile up under a key (`cache[id] = ...`) and nothing ever removes them — it's a cache with no eviction policy, which is a memory leak with extra steps. (TanStack Query's own cache is the counter-example done right: entries are keyed the same way, but `gcTime` actually evicts unused ones after their last consumer unsubscribes.)

Mechanically, "dynamic" means: a factory function (or class) creates the model through a lazy `useState` initializer, React retains the chosen instance across renders of its owning component, and external subscriptions/resources are released on unmount. Garbage collection can reclaim the model once nothing retains it. Per-library specifics:

- **Effector**: factory creates events/stores/effects/`sample` wiring; call it inside a lazy `useState` initializer. (Effector's own docs recommend static, module-scope creation for leak-safety — in practice, a fully self-contained factory with no `sample` link to a long-lived static unit collects fine without `clearNode`; don't assume a link into static units behaves the same.)
- **Zustand**: a vanilla `createStore()` per instance (their documented pattern for scoping to a component), or `useState(() => create(...))`.
- **MobX**: `new SomeStore()` inside `useState`/`useLocalObservable`; wrap the consuming component in `observer()` or it won't re-render.
- **Jotai**: a per-instance `createStore()` + `<Provider store={...}>`, with atoms created inside `useState` rather than at module scope, so instances don't share atoms.
- **XState / Reatom / RxJS-based stores**: same shape — factory in a lazy `useState` initializer, external resources torn down on unmount. Library hooks that already own this lifecycle, such as `useActorRef`, remain appropriate.
- **Redux / RTK**: a standalone `configureStore()` can belong to a component just like other external stores; see the [factory and owning hook example](references/readonly-models.md#redux--rtk-keep-dispatch-inside-commands). Distinguish this from injecting a slice into an existing application-wide store: unmounting a consumer does not remove that slice or its state. Choose the intended owner explicitly and clean up subscriptions and any middleware resources.
- **TanStack React Query**: usually needs none of this — `useQuery`/`useMutation` already scope server state to the call site via `queryKey`; reach for a client-side store only once you need client state react-query doesn't model.

### Retain dynamic model identity with `useState`

**Use `const [model] = useState(() => createModel())` when manually creating a component-owned model. Do not use `useMemo` to retain a mutable store, atom, subject, action, actor, or class instance.** `useMemo` caches a calculation result; React does not promise that its cache determines the model's lifetime. See React's precise explanation: [useMemo — Caveats](https://react.dev/reference/react/useMemo#caveats).

This does not mean that `useMemo(..., [])` randomly resets an already mounted model on ordinary production renders. React documents cache disposal during development edits and suspension before the initial mount. Initial suspension also discards component state: `useState` is not a way to preserve an uncommitted render. See [Suspense — Caveats](https://react.dev/reference/react/Suspense#caveats). The reason to choose `useState` is that retaining the selected instance is part of component state semantics, rather than a performance-cache assumption.

```tsx
import { useState } from 'react';
import { createStore, useStore, type StoreApi } from 'zustand';

type CounterState = Readonly<{ count: number }>;
type CounterReader = Pick<
  StoreApi<CounterState>,
  'getState' | 'getInitialState' | 'subscribe'
>;

function createCounterModel() {
  const internal = createStore<CounterState>()(() =>
    Object.freeze({ count: 0 }),
  );
  const store: CounterReader = {
    getState: internal.getState,
    getInitialState: internal.getInitialState,
    subscribe: internal.subscribe,
  };
  const increment = () => {
    internal.setState(
      (state) => Object.freeze({ count: state.count + 1 }),
      true,
    );
  };
  return { store, increment };
}

export function useCounterModel() {
  const [model] = useState(() => createCounterModel());
  const count = useStore(model.store, (state) => state.count);
  return { count, increment: model.increment };
}
```

The initializer must be safe to repeat and discard: Strict Mode can call it twice in development. Start network requests, timers, external subscriptions, and actors in an effect or the library's lifecycle hook, with matching cleanup; do not start them in the initializer. See [useState — My initializer or updater function runs twice](https://react.dev/reference/react/useState#my-initializer-or-updater-function-runs-twice).

When reviewing a `useMemo` with dependencies, first determine whether it creates mutable state or only derives a value. Keep memoization for derived values, form initial values, and stateless adapters that must follow changing inputs. A `useState` initializer only uses initial inputs: handle subsequent inputs through model methods/effects, or explicitly remount an owner with a `key` when replacing the whole model is intended. Preserve library hooks that already manage instance lifetime instead of wrapping every hook in `useState`.

## Rule 4 — Encapsulation: factories return read-only state and explicit commands

**Every data-model factory must expose data for reading and intentional methods for changing it.** Consumers must not directly assign public data fields or mutate collections; they request changes through the model's public API. Keep mutation capabilities outside that contract private. This applies even when the factory is internal and its only caller is a hook or a same-feature wrapper. Exporting only hooks does not by itself define which changes callers are allowed to make.

**The key boundary is child factory → composition factory.** A page factory can call four factories for filters, sort, pagination, and a list. Each child owns its state transitions and returns read-only state plus commands (events, methods, or deliberately exposed effects). The parent reads/combines that state and coordinates commands. It must not attach new reducers to a child's store or assign its fields: otherwise the child's business rules become distributed across callers. Making only the final React hook read-only is too late; protect each child factory's return value.

**Keep connections between child models in the parent.** Do not pass sibling stores or refresh events into a child factory to let it wire the page's workflow internally. For example, `createCarsListModel()` returns read-only result/status stores and `fetchCarsFx`, which accepts plain query parameters. The page builds `$queryParams` and connects refresh clocks to that effect with `sample`. The list owns loading and result/error transitions; the page owns when to load and where parameters come from. Initial values and service dependencies are separate from this sibling-model wiring.

**Review two separate boundaries: the data value and the reactive unit used to read it.** `StoreWritable<readonly Car[]>` still exposes a writable Effector unit; readonly array/object types do not turn it into `Store<readonly Car[]>`. Keep writable source units inside the child implementation and return native read-only/derived units to callers. This requirement is independent of lifetime: a composed model can itself be a singleton or belong to a page. A private writable store used only inside one module is not a leaked factory capability merely because its hook reads it; do not require a derived wrapper solely because that store is static or is passed to a React adapter.

For Effector, finish the source's `.on`/`.reset` wiring first, then expose `readonly(source)` from `patronum` or `source.map(value => value)`. Do not merely annotate the original unit as `Store<T>`. This prevents callers from extending its reducers or targeting it with `sample`, while separate command events remain callable. Already-derived units, such as an effect's `.pending`, need no extra wrapper. Readonly data types remain useful in addition to this boundary. See [Patronum readonly](https://patronum.effector.dev/operators/readonly/) and the [Effector store API](https://effector.dev/en/api/effector/store/).

The contract has two parts: reactive reads/subscriptions and mutation methods such as `setCars`, `setFilters`, `increment`, `reload`, or `reset`. **A setter, including `setState`, is not automatically an encapsulation violation.** A generic setter or updater callback is valid when arbitrary updates to the exposed state are an intended part of the model's contract. Restrict it when it would bypass actual invariants, such as independently maintained loading status, derived values, or coordinated child-model updates. Judge permitted operations, not method names. Scope DI contracts accordingly and keep cross-feature wiring in components/hooks as in Rule 2.

An allowed setter is an intentional write operation; it does not make the read side writable. In particular, Effector `.on`/`.reset` attach behavior to the graph, and accepting a store as a `sample` target grants arbitrary external writes. Do not equate these capabilities with a model command just because setters are permitted. Check the actual library's API, rather than treating readonly data typing as a substitute for its native read-only mechanism.

Use the library's read-only primitive or a reader facade when consumers should not receive its general mutation API. The Zustand example above chooses an increment-only contract and therefore omits `setState`; that is an example of a narrow contract, not a universal ban on exposing setters. Commands may stay inside Zustand state. Returning state or selected fields from a hook is valid; returning a store with `setState` is also valid when that capability is intentional and the exposed data has an appropriate readonly contract. Do not introduce a wrapper solely because a method is named `setState`.

Protect the **data** as well as choosing the mutation API. For example, a valid contract can expose `readonly cars: ReadonlyArray<Readonly<Car>>` alongside `setCars(cars: Car[]): void`. This prevents array edits and assignments to immediate car fields in TypeScript while retaining the setter. `readonly Car[]` alone does not make car fields readonly; model deeper objects with readonly types to the depth needed. Returning a reference through a readonly type is acceptable for compile-time protection. Do not require cloning or freezing by default.

Be precise about guarantees: TypeScript `private`/`readonly` and type narrowing do not enforce runtime access control. `Readonly<StoreApi<T>>` keeps callable mutators and does not make the state returned by `getState()` deeply readonly. A `Pick` or cast does not remove methods from an object. When runtime prevention is required, use immutable snapshots, defensive projections/copies, or a suitable read-only wrapper. Shallow `Object.freeze` does not protect nested data. Preserve reactivity and stable snapshot identity; do not freeze a live observable store or clone a snapshot on every read.

Read [read-only model APIs by state manager](references/readonly-models.md) when implementing or reviewing this boundary. It covers all nine libraries above, their native mechanisms, and their limits. Check the installed version before choosing an API; do not add a dependency solely for a helper if an existing derived primitive provides the required boundary.

## Advanced: composing several models that belong to the SAME feature

Rule 2 keeps composition of _independent features_ in components/hooks. A factory may compose child models that implement pieces of **one** feature. Import their factory functions/classes, create their instances, and work through their return contracts.

Example: a table's filters, sort, pagination, and list are four single-responsibility models (each independently fine per Rule 1), but they're always used together, on one screen, and some operations need to touch more than one (changing a filter should reset the page). Compose them with a wrapper — a factory/class that creates all four and exposes wrapper commands. **The children enforce encapsulation against this wrapper as well as against UI callers.**

In MobX, a child has private observable fields, getter-only reads, and methods that own the writes. The other three classes below follow the same contract; their implementations are omitted:

```ts
import { makeAutoObservable } from 'mobx';

class PaginateCarsStore {
  private _page = 1;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get page() {
    return this._page;
  }

  setPage(page: number) {
    this._page = page; // Only the child implements the state transition.
  }
}

class CarsPageStore {
  private readonly filterStore = new FilterCarsStore();
  private readonly sortStore = new SortCarsStore();
  private readonly paginateStore = new PaginateCarsStore();
  private readonly listStore = new CarsListStore();

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get page() {
    return this.paginateStore.page; // Reading the child is allowed.
  }

  setFilters(patch: FiltersPatch) {
    this.filterStore.setFilters(patch);
    this.paginateStore.setPage(1); // The parent coordinates child commands.

    // Not allowed, even here inside the parent:
    // this.paginateStore.page = 1;  // Getter has no setter.
    // this.paginateStore._page = 1; // Private child implementation.
  }
}
```

TypeScript enforces private field access and getter-only assignment; this is not a security boundary against casts or arbitrary JavaScript. Keep collection values readonly too. The wrapper's private child references protect a different boundary: callers cannot bypass its coordinated commands. Making a child reference `private readonly` does not itself protect that child's state from the wrapper.

In Effector, the equivalent is returning `$page: $internal.map(value => value)` (or Patronum `readonly($internal)`) together with `pageChanged`. The parent may read `$page` with `combine`/`sample` and route a filter change to `pageChanged`. It cannot call `$page.on(...)` or use `$page` as a `sample` target. See the [four-factory composition example](references/readonly-models.md#effector-keep-command-inputs-separate-from-state-outputs): the pagination reducer stays in the child, while the decision to reset pagination after a filter change belongs to the page.

Retain the composed instance under the intended owner and expose its reads/commands through a hook. The examples in `frontend/src/effector-page-model` and `frontend/src/mobx-page-model` intentionally retain one composed instance at module scope; the same factory boundaries apply to page-owned instances.

None of the four sibling models know about each other or about the wrapper; only the wrapper knows about them, and only in one direction (wrapper → siblings, never back). This is Rule 2 applied one level up, not an exception to it — the four pieces are one feature's internals, not four features.

Keep child capabilities that bypass parent coordination private and expose read-only views plus coordinated commands. A public `readonly filterStore` only prevents replacing the reference; it still lets callers invoke child commands. In MobX, callers must use the wrapper's `setFilters`, which also resets pagination. In Effector, re-exposing `filtersChanged` can be valid when the parent attaches the reset coordination to that same event, so every invocation follows it. The wrapper's hook must preserve the same boundary.

The boundary: if someone later adds an unrelated, independently-useful feature (e.g. a "create car" model that could exist without this table) into the same wrapper, that crosses back into the violation Rule 2 forbids. That composition belongs in a component instead, the same way `OrdersTableWidget` above wires `ImportButton` to the table — not inside a class that reaches across features on its own.

Constructing the wrapper's siblings with plain `new` (not passed in as constructor parameters) is fine here, not a dependency-injection smell — DI exists to let you swap an implementation (for tests, for a different environment); each sibling here has exactly one real implementation, so there's nothing to swap, and adding a parameterized constructor "to be safe" is pure overengineering for this case.

## Self-check when writing or reviewing code

- Can a factory or hook consumer change data outside the model's intended contract or bypass an actual invariant? → Restrict those capabilities. Keep intentional setters, including generic `setState` when appropriate; do not flag method names or returning state alone.
- Can a composition factory write directly into a child or attach new state transitions to it? → Protect the child factory's return contract with read-only state plus commands. In Effector verify returned readers are `Store<T>` rather than `StoreWritable<T>` and `is.targetable(reader)` is false. In MobX verify the parent reads getters and calls methods instead of assigning fields. Do not stop at checking the final React hook.
- Can callers directly assign public fields or mutate returned collections through their types? → Add readonly data contracts at the needed depth while retaining allowed mutation methods. Distinguish compile-time protection from runtime enforcement; do not add cloning/freezing without a requirement.
- Does `useMemo` create and retain a mutable dynamic model? → Use lazy `useState`; check changing inputs, initialization side effects, and cleanup. Keep `useMemo` for actual derived values.
- Does a mutation hook invalidate a query key owned by another feature? → Accept `onSuccess`/`onError` and let the component that owns both features choose `refetch` or invalidation.
- Does a model import an independent feature's live state or internals? → Compose those features in components/hooks. Importing child factories/classes within one feature is allowed; check their read-only return contracts.
- Does the feature's React entry point export live model instances? → Keep instances private and expose hooks. Internal factories/classes may be exported for composition within the feature.
- Must the data survive page/tab changes or the unmounting of individual consumers? → A singleton or another deliberately longer-lived owner is appropriate; global state alone is not an anti-pattern.
- Is the model useful only while its page exists? → Create it in that page's owner and clean up with the owner. Share through props, or use a page-scoped Provider when many consumers would otherwise require props drilling; do not create an instance per consumer.
- When composing several models into one hook: are all of them genuinely pieces of **one** feature/screen that are always used together? → If an unrelated, independently-existing feature is being pulled in, pull that wiring back out into a component.
