# Effector + FSD

This tab uses the same car CRUD, filters, sorting, and pagination as the React Query + FSD tab. It also shows each car's preparation progress and opens its tasks in a modal.

## Dependency direction

`pages → widgets → features → entities → shared`. Imports between slices on the same layer are avoided. Each slice exposes a narrow `index.ts` public API; the page imports widgets only through those APIs.

- `entities/car` owns car types, the list request and Effector resource hook, and `useCarsListParams` for reusable car-list filters, sorting, and pagination.
- `entities/preparation-task` owns task types, the list request, and the Effector resource hook.
- Each `features/*` slice owns its mutation request and hook. Mutation hooks do not import other models or invalidate another entity's cache.
- Mutation hooks use the shared `useEffectorAction` adapter and receive callbacks as an options object, for example `useAddPreparationTask({ onSuccess })`. The caller composes the callback; the hook runs it after a successful action.
- `features/delete-car` also owns its confirmation dialog; the mutation error is displayed there. The page receives only the successful deletion callback and refreshes its list.
- `widgets/car-catalog` renders filters, table, and pagination. It receives data and callbacks through props.
- `widgets/car-editor` has separate create and edit components. Creation selects an existing car in a dedicated picker, projects only editable fields into the form, and resets the form when a different car is selected.
- `widgets/preparation-dialog` composes task query and mutation hooks inside the mounted modal.
- `pages/cars` wires widgets together. After a task changes, the modal calls `onChanged`; the page uses that callback to refresh the car list. Neither task model imports the car model nor car model imports the task model.

The car-list parameters are created when their owning page mounts; filter, sort, and page-size changes reset pagination inside the entity hook. Resource and action models are created inside their consuming hooks, so their lifecycle follows the mounted component. `useEffectorResource` keys requests by data-source mode and parameters, while `useEffectorAction` provides pending/error state and success callbacks. No application model or store is exported as a singleton.
