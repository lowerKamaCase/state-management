# Effector + MVVM

This tab implements the same car catalog, CRUD actions, and preparation tasks as
the other architecture examples. The Add car dialog can search and page through
existing cars; selecting one copies its editable fields into a new draft. The
user can then change the draft before creating a distinct car.

Creation and editing have separate entry components. `CarCreator` stores the
selected car including its identity and composes `CarSourcePicker` with the
create action. It passes only editable fields to the mode-neutral form. The
form draft resets when the selected car's ID changes; searching or paging the
picker leaves that draft intact. `CarEditor` only updates an existing car.

The three roles are separated by responsibility:

- **Model:** Local `slices/*/api` and `slices/*/model` modules own server access,
  Effector resource/action hooks, and typed car/task data. Resource keys use the `effector-mvvm` namespace.
- **ViewModel:** Hooks in `view-model/` prepare list, picker, dialog, and form
  state and expose commands. The delete dialog has a local
  `slices/delete-car/view-model` hook. Query refetches never reset the user's
  edits.
- **View:** Components in `view/` and `slices/*/ui` render the state and forward
  events. The page connects independent actions through `onSuccess` callbacks.

Effector resource/action hooks are the state-manager implementation in this
example. The MVVM boundaries remain independent of the state manager, and this
folder imports no code from other architecture examples.
