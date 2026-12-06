# Effector + Vertical Slices

This tab keeps each user request in its own slice under `slices/`: listing
cars, creating/updating/deleting a car, listing preparation tasks, adding a
task, and changing task status. Each slice owns its API and Effector resource
or action hook.
The page-level `CarsPage.tsx` is the composition point: it preserves the
existing hook order and passes explicit callbacks between independent slices.

The create request is composed in `CarCreator`: its picker reads the car list
and copies editable fields into a new draft. `CarEditor` handles only updates;
the shared form does not switch behavior based on a mode prop.

Small stable items used by multiple slices live in `common/` (HTTP request
helper, car/task types, reusable car form controls, and debounce helper). Page
composition owns the editor and preparation dialog. There are no application-
wide entities, features, widgets, or imports from another architecture tab.

Effector resource keys use the local `effector-vertical-slice` namespace.
Successful task actions refresh both the task list and car catalog counters
through page callbacks. Resource/action stores are scoped to their consuming
hooks, with no exported singleton. This is a frontend-only example; there is
no backend change.
